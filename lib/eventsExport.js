// lib/eventsExport.js — the rows for the "Export to Google Sheet" button on Events.
//
// Pure: takes CRM records, returns two tables (arrays of rows, header first).
//   Events: one row per event, every status (high-level view).
//   Nights: one row per night that already happened (one-time events + each held date of
//           a repeating series), with that night's numbers. Pending and cancelled events
//           have no nights. Headcount follows Grant Metrics: typed wins, else that night's
//           door sign-ins when exactly one event was held that night.

import { expandSeries, effectiveHeadcounts, hostedBy } from "./grantMetrics.js";
import { pickOrganizer } from "./eventPortal.js";

const WEEKDAYS = ["Sundays", "Mondays", "Tuesdays", "Wednesdays", "Thursdays", "Fridays", "Saturdays"];
const HOSTED = { sprout: "Sprout", member: "Member", partner: "Partner", rental: "Rental" };
const STATUS = { pending: "Pending", upcoming: "Upcoming", completed: "Completed", cancelled: "Cancelled" };
const num = (v) => (v == null || v === "" ? null : Number(v));
const blank = (v) => (v == null ? "" : v);

/** "18:30" → "6:30pm" */
export function fmtTime(t) {
  if (!t || !/^\d{1,2}:\d{2}/.test(t)) return "";
  let [h, m] = t.split(":").map(Number);
  const ap = h >= 12 ? "pm" : "am";
  h = h % 12 || 12;
  return m ? `${h}:${String(m).padStart(2, "0")}${ap}` : `${h}${ap}`;
}

/** "Weekly on Fridays", "On specific dates: 2026-08-21, …", or "" for a one-time event. */
export function repeatText(ev) {
  const r = ev.recurrence;
  if (!r || !r.frequency) return "";
  const until = r.until ? ` until ${r.until}` : "";
  if (r.frequency === "weekly") return `Weekly on ${WEEKDAYS[r.weekday ?? 0]}${until}`;
  if (r.frequency === "biweekly") return `Every 2 weeks on ${WEEKDAYS[r.weekday ?? 0]}${until}`;
  if (r.frequency === "monthly") return `Monthly${until}`;
  if (r.frequency === "daily") return `Daily${until}`;
  if (r.frequency === "dates") return `On specific dates: ${[...(r.dates || [])].sort().join(", ")}`;
  return "Repeats";
}

/**
 * @param events     merged event records
 * @param contacts   contacts linked to those events (for the host)
 * @param orgs       all orgs
 * @param portals    [{event_id, token}]
 * @param waiting    { event_id: number of booking dates waiting for approval }
 * @param programCounts { event_id: number of program submissions }
 * @param signins    { 'YYYY-MM-DD': unique door sign-ins }
 * @param today      'YYYY-MM-DD' in New York
 * @param origin     app origin for portal links
 */
export function buildEventsExport({ events = [], contacts = [], orgs = [], portals = [], waiting = {}, programCounts = {}, signins = {}, today, origin = "" }) {
  const orgById = new Map(orgs.map((o) => [o.id, o]));
  const portalBy = new Map(portals.map((p) => [p.event_id, p.token]));

  // Nights: past dates only. Today counts once the date has started (an event tonight shows tonight).
  const held = events.filter((ev) => !ev.recurrence?.frequency && ev.event_date && ev.event_date <= today
    && ev.status !== "pending" && ev.status !== "cancelled");
  const earliest = events.reduce((m, ev) => (ev.event_date && ev.event_date < m ? ev.event_date : m), today);
  const series = expandSeries(events, earliest, today);
  const nights = [...held, ...series];
  const counts = effectiveHeadcounts(nights, signins);

  const nightRows = nights
    .map((n) => {
      const o = n.outcomes || {};
      const seriesId = n.seriesId || n.id;
      const head = counts[n.id];
      const artists = num(o.artists) ?? (n.seriesId ? null : programCounts[n.id] || null);
      const fee = num(o.rental_fee);
      return {
        date: n.event_date,
        row: [
          n.event_date,
          n.name || "",
          HOSTED[hostedBy(n)] || "Sprout",
          n.seriesId ? "Yes" : "",
          head ? head.n : "",
          head ? (head.source === "kiosk" ? "Door sign-ins" : head.source === "survey" ? "Host survey" : "Typed") : "Missing",
          blank(num(o.first_timers)),
          blank(num(o.emails_collected)),
          blank(artists),
          blank(num(o.members_attended)),
          blank(num(o.dues_collected)),
          blank(fee),
          fee != null ? (o.rental_paid ? "Yes" : "No") : "",
          seriesId,
        ],
        seriesId, head: head?.n ?? null, first: num(o.first_timers), fee, paid: !!o.rental_paid,
      };
    })
    .sort((a, b) => (b.date || "").localeCompare(a.date || ""));

  // Per-event totals from its nights.
  const totals = {};
  nightRows.forEach((n) => {
    const t = (totals[n.seriesId] ||= { nights: 0, people: 0, first: 0, fee: 0, unpaid: 0, hasPeople: false, hasFirst: false, hasFee: false });
    t.nights++;
    if (n.head != null) { t.people += n.head; t.hasPeople = true; }
    if (n.first != null) { t.first += n.first; t.hasFirst = true; }
    if (n.fee != null) { t.fee += n.fee; t.hasFee = true; if (!n.paid) t.unpaid += n.fee; }
  });

  const eventRows = events
    .map((ev) => {
      const host = pickOrganizer(ev, contacts);
      const org = orgById.get(host?.org_ids?.[0] || host?.org_id);
      const t = totals[ev.id] || {};
      const repeats = repeatText(ev);
      const token = portalBy.get(ev.id);
      const hostName = host ? [host.first_name, host.last_name].filter(Boolean).join(" ") : "";
      return {
        date: ev.event_date || "",
        row: [
          ev.name || "",
          STATUS[ev.status] || ev.status || "",
          HOSTED[hostedBy(ev)] || "Sprout",
          ev.event_date || "",
          repeats,
          fmtTime(ev.start_time),
          fmtTime(ev.end_time),
          ev.location || "",
          hostName,
          host?.email || "",
          host?.phone || "",
          org?.name || "",
          t.nights || "",
          t.hasPeople ? t.people : "",
          t.hasFirst ? t.first : "",
          t.hasFee ? t.fee : "",
          t.hasFee ? (t.unpaid ? `$${t.unpaid} unpaid` : "Paid") : "",
          waiting[ev.id] || "",
          token && origin ? `${origin}/portal/${token}` : "",
          ev.id,
        ],
      };
    })
    .sort((a, b) => (b.date || "").localeCompare(a.date || ""));

  return {
    events: [
      ["Event", "Status", "Hosted by", "Date", "Repeats", "Start", "End", "Location", "Host", "Host email", "Host phone", "Organization",
        "Nights held", "Attendance (all nights)", "First-timers (all nights)", "Rental fees ($)", "Rental paid", "Dates waiting for approval", "Host portal", "CRM id"],
      ...eventRows.map((r) => r.row),
    ],
    nights: [
      ["Date", "Event", "Hosted by", "Repeating series", "Attendance", "Attendance from", "First-timers", "Emails collected", "Artists",
        "Members who came", "Dues collected ($)", "Rental fee ($)", "Rental paid", "CRM id"],
      ...nightRows.map((r) => r.row),
    ],
  };
}
