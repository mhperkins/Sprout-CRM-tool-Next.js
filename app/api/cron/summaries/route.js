// POST /api/cron/summaries — called every 15 minutes by pg_cron (job
// sprout-day-board-summaries). Decides whether a Sprout calendar email is due in New York
// time, claims it so it sends once, sends it, and gives the claim back if the send fails so
// the next check retries.
//
// Monday overview: Monday from 8am. Today and tomorrow: every day from 9am, with a
// "Waiting on you" list of unanswered email (lib/inboxWatch.js) and a Grants list
// (lib/grantsDigest.js). Skipped only when both days are empty on the Sprout calendar,
// nobody is waiting, and Grants has nothing to show.
//
// Also: /submit reminders. Anyone who stopped after step 1 gets one email on day 3 and
// one on day 14, sent between 10am and 8pm New York time. Each is claimed before it
// sends (see lib/showcaseDb.js) and given back if the send fails.
//
// Auth: pg_cron sends the Vault secret as a Bearer token; the route compares its sha256
// with sprout_cron_keys. The plaintext never leaves the database.

import { NextResponse } from "next/server";
import { createHash, randomBytes, timingSafeEqual } from "crypto";
import { svc, hasServiceKey } from "@/lib/portalDb";
import { sendEmail, sendSubmitReminder } from "@/lib/notify";
import { dueReminders, claimReminder, releaseReminder } from "@/lib/showcaseDb";
import { fetchSproutEvents } from "@/lib/googleCalendar";
import { buildMondayOverview, buildTodayTomorrow, DAY_BOARD_TO } from "@/lib/dayBoardSummary";
import { fetchWaiting } from "@/lib/inboxWatch";
import { fetchGrantDigest } from "@/lib/grantsDigest";
import { etParts, addDays, weekdayIndex } from "@/lib/dayBoard";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

async function authorized(req) {
  const tok = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  if (!tok) return false;
  const { data } = await svc().from("sprout_cron_keys").select("key_hash").eq("name", "summaries").maybeSingle();
  if (!data?.key_hash) return false;
  const a = Buffer.from(createHash("sha256").update(tok).digest("hex"));
  const b = Buffer.from(data.key_hash);
  return a.length === b.length && timingSafeEqual(a, b);
}

const STALE_CLAIM_MS = 10 * 60 * 1000;

/** Claim a send. Returns the claim token, or null when it already went (or is going) out. */
async function claimSend(kind, period) {
  const claim = randomBytes(12).toString("hex");
  const row = { kind, period, claim_token: claim };
  let { error } = await svc().from("sprout_summary_sends").insert(row);
  if (error?.code === "23505") {
    // A run the platform killed mid-send never gave its claim back. Take over a claim that
    // never recorded a send and is older than any run could last, instead of skipping forever.
    const cutoff = new Date(Date.now() - STALE_CLAIM_MS).toISOString();
    const { data: stale } = await svc().from("sprout_summary_sends").delete()
      .eq("kind", kind).eq("period", period).is("sent_at", null).lt("created_at", cutoff).select("claim_token");
    if (!stale?.length) return null;
    ({ error } = await svc().from("sprout_summary_sends").insert(row));
    if (error?.code === "23505") return null;
  }
  if (error) throw new Error("claim: " + error.message);
  return claim;
}

const alreadySent = async (kind, period) => {
  const { data } = await svc().from("sprout_summary_sends").select("sent_at").eq("kind", kind).eq("period", period).maybeSingle();
  return Boolean(data?.sent_at);
};

async function sendOnce(kind, period, build) {
  const claim = await claimSend(kind, period);
  if (!claim) return "already sent";
  try {
    const { subject, html } = await build();
    await sendEmail({ to: DAY_BOARD_TO, subject, html });
    await svc().from("sprout_summary_sends").update({ sent_at: new Date().toISOString() })
      .eq("kind", kind).eq("period", period).eq("claim_token", claim);
    return "sent";
  } catch (e) {
    await svc().from("sprout_summary_sends").delete().eq("kind", kind).eq("period", period).eq("claim_token", claim);
    console.error(`calendar email ${kind} ${period} failed:`, e?.message || e);
    return "failed, will retry";
  }
}

export async function POST(req) {
  if (!hasServiceKey()) return NextResponse.json({ error: "not configured" }, { status: 503 });
  if (!(await authorized(req))) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const now = etParts();
  const out = {};

  // Runs first and catches its own errors, so it never blocks the calendar emails
  // and a calendar failure below never skips it.
  if (now.minutes >= 10 * 60 && now.minutes < 20 * 60) {
    out.submitReminders = await sendSubmitReminders(new URL(req.url).origin);
  } else {
    out.submitReminders = "not due";
  }

  try {
    if (weekdayIndex(now.date) === 0 && now.minutes >= 8 * 60) {
      out.monday = await sendOnce("monday", now.date, async () =>
        buildMondayOverview(now.date, await fetchSproutEvents(now.date, addDays(now.date, 6))));
    } else {
      out.monday = "not due";
    }

    if (now.minutes >= 9 * 60) {
      const tomorrow = addDays(now.date, 1);
      if (await alreadySent("daily", now.date)) {
        out.daily = "already sent";
      } else {
        const events = await fetchSproutEvents(now.date, tomorrow);
        const todayEvents = events.filter((e) => e.date === now.date);
        const tomorrowEvents = events.filter((e) => e.date === tomorrow);
        // A failed inbox check never blocks the calendar email; it shows a one-line note.
        let waiting;
        try {
          waiting = await fetchWaiting();
        } catch (e) {
          console.error("inbox check failed:", e?.message || e);
          waiting = null;
        }
        out.waiting = waiting === null ? "check failed" : waiting.length;
        // Same for Grants: a failed check shows a note and never blocks the email.
        let grants;
        try {
          grants = await fetchGrantDigest(now.date);
        } catch (e) {
          console.error("grants check failed:", e?.message || e);
          grants = null;
        }
        const grantsDue = grants && (grants.review.length || grants.deadlines.length || grants.cycles.length);
        out.grants = grants === null ? "check failed" : { review: grants.review.length, deadlines: grants.deadlines.length };
        out.daily = events.length || waiting?.length || grantsDue
          ? await sendOnce("daily", now.date, () => buildTodayTomorrow(now.date, todayEvents, tomorrowEvents, waiting, Date.now(), grants))
          : "nothing today or tomorrow";
      }
    } else {
      out.daily = "not due";
    }
  } catch (e) {
    console.error("calendar emails:", e?.message || e);
    return NextResponse.json({ error: "check failed" }, { status: 500 });
  }

  return NextResponse.json(out);
}

async function sendSubmitReminders(origin) {
  let rows;
  try { rows = await dueReminders(); }
  catch (e) { console.error("submit reminders — lookup failed:", e?.message || e); return "check failed"; }
  let sent = 0;
  for (const row of rows.slice(0, 20)) {
    if (!(await claimReminder(row))) continue;
    try {
      await sendSubmitReminder({ name: row.name, email: row.email, url: `${origin}/submit?t=${encodeURIComponent(row.token)}` });
      sent += 1;
    } catch (e) {
      await releaseReminder(row);
      console.error(`submit reminder ${row.id} failed:`, e?.message || e);
    }
  }
  return sent;
}
