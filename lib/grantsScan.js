// lib/grantsScan.js — SERVER ONLY. One Finder scan, Career Desk style:
//   1. discover  Claude + live web search returns candidate openings (watched funders first)
//   2. dedupe    against every lead ever seen (nothing is added twice)
//   3. rules     free filter (lib/grantsRules.js); filtered leads keep their reason
//   4. link      the tool opens each application page itself; a dead link is filtered
//   5. score     Claude scores survivors 0-100 with an angle, reading past dismissal reasons
//   6. save      funders + leads, scan row counts
// Started by /api/grants/scan (Scan now) and /api/cron/grants-scan (weekly), both via after().

import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod/v4";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { randomBytes } from "crypto";
import { svc } from "./portalDb";
import { applyRules, dedupeKey, normName, todayNY, withDefaults, SCOPES, TYPES } from "./grantsRules";

const MODEL = "claude-opus-5-5";
const BETAS = ["server-side-fallback-2026-07-01"];
const rid = (p) => `${p}_${randomBytes(6).toString("hex")}`;
const slug = (s) => String(s || "").toLowerCase().replace(/\(.*?\)/g, "").replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 48);

/* ─── context ─────────────────────────────────────────────────────────────── */

async function loadContext() {
  const db = svc();
  const [rules, profile, funders, leads, grants] = await Promise.all([
    db.from("sprout_grant_settings").select("data").eq("id", "rules").maybeSingle(),
    db.from("sprout_profile").select("data").eq("id", "profile").maybeSingle(),
    db.from("sprout_funders").select("id,name,watched,data"),
    db.from("sprout_grant_leads").select("dedupe_key,funder_name,title,status,reason,decided_at").order("decided_at", { ascending: false, nullsFirst: false }),
    db.from("sprout_grants").select("data"),
  ]);
  for (const r of [rules, profile, funders, leads, grants]) if (r.error) throw new Error(r.error.message);
  return {
    rules: withDefaults(rules.data?.data),
    profile: profile.data?.data || {},
    funders: funders.data || [],
    leads: leads.data || [],
    grants: (grants.data || []).map((g) => g.data),
  };
}

function profileBlock(p, rules) {
  const lines = [
    `Organization: ${p.legalName || "Sprout Society"} (EIN ${p.ein || "83-1298420"}), 501(c)(3), founded ${p.founded || rules.founded_year}`,
    `Location: ${p.address || "Bushwick, Brooklyn, NY"}; serves ${p.serviceArea || "Brooklyn and NYC"}`,
    `Annual budget: ${p.annualBudget || "under $100,000"}; staff ${p.numStaff || "small"}; volunteers ${p.numVolunteers || "some"}`,
    `Mission: ${p.mission || ""}`,
    `Programs: ${p.programs || ""}`,
    `Who we serve: ${p.population || ""}`,
    `What we are looking for: ${rules.looking_for}`,
  ];
  return lines.join("\n");
}

function dismissedBlock(leads) {
  const d = leads.filter((l) => l.status === "dismissed" && l.reason).slice(0, 40);
  if (!d.length) return "None yet.";
  return d.map((l) => `- ${l.funder_name}: ${l.title} — dismissed because: ${l.reason}`).join("\n");
}

/* ─── 1. discover ─────────────────────────────────────────────────────────── */

const SCOPE_IDS = SCOPES.map((s) => s.id).join(" | ");
const TYPE_IDS = TYPES.map((t) => t.id).join(" | ");

function discoverPrompt(ctx, mode) {
  const today = todayNY();
  const watched = ctx.funders.filter((f) => f.watched).map((f) => `- ${f.name}${f.data?.website ? ` (${f.data.website})` : ""}`).join("\n");
  const known = ctx.leads.slice(0, 150).map((l) => `- ${l.funder_name}: ${l.title}`).join("\n") || "None yet.";
  const task = mode === "watched"
    ? `TASK. For EVERY funder below, search for its current or next grant cycle and its real application or guidelines page. Return one item per open or upcoming cycle; skip a funder only when it has no program Sprout could apply to, and say so in that case by leaving it out.
WATCHED FUNDERS
${watched}`
    : `TASK. Find 12 to 15 grant openings from funders NOT in this list:
${watched || "(none)"}
Favor NYC and New York State foundations, community foundations, arts and culture funders, social connection and loneliness funders, women-led funds, and microgrants for small nonprofits. Use several different searches.`;
  return `Today is ${today}. Find grant openings Sprout Society can apply for now or in the next 9 months.

ABOUT SPROUT SOCIETY
${profileBlock(ctx.profile, ctx.rules)}

${task}

ALREADY KNOWN (skip unless a new cycle has a new page)
${known}

PAST DISMISSALS (Max's reasons; do not return openings like these)
${dismissedBlock(ctx.leads)}

RULES FOR EVERY RESULT
- Use web search for every opening. Never give a link from memory. The url must be the funder's own application or guidelines page that you saw in search results, not an aggregator like Instrumentl, Candid or GrantWatch.
- If you cannot find a deadline, set deadline null and say so in notes. Do not guess dates or amounts.
- Skip anything whose deadline has passed unless the next cycle's dates are published.
- location_scope means WHO MAY APPLY: "nyc" = only NYC groups; "new_york_state" = New York State groups; "national" = groups anywhere in the US (or anywhere in the world), so NYC qualifies; "other_state" = only groups in another state or region; "international" = only groups outside the US.

When you are done searching, reply with ONLY a JSON array in a \`\`\`json code block. Each item:
{
  "funder": "Funder name",
  "funder_website": "https://...",
  "title": "Program or cycle name, e.g. General Grants 2027",
  "url": "https://... (application or guidelines page you saw)",
  "amount_text": "e.g. Up to $10,000",
  "amount_max": 10000 or null,
  "deadline": "YYYY-MM-DD" or null,
  "rolling": true/false,
  "open_months": [1-12 months when applications open],
  "due_months": [1-12 months when applications are due],
  "location_scope": "${SCOPE_IDS}",
  "budget_cap": maximum applicant budget in dollars or null,
  "min_years": minimum years in operation or null,
  "types": ["${TYPE_IDS}"],
  "what_they_fund": "one or two sentences",
  "eligibility": "key requirements in one or two sentences",
  "notes": "anything uncertain",
  "watched": ${mode === "watched" ? "true" : "false"}
}`;
}

function client() {
  if (!process.env.ANTHROPIC_API_KEY) throw new Error("ANTHROPIC_API_KEY is not set");
  return new Anthropic();
}

/** Run a request, resuming pause_turn (long web searches) up to 4 times. */
async function runWithSearch(anthropic, prompt) {
  const messages = [{ role: "user", content: prompt }];
  const all = [];
  let msg;
  for (let i = 0; i < 5; i++) {
    const stream = anthropic.beta.messages.stream({
      model: MODEL,
      max_tokens: 32000,
      betas: BETAS,
      fallbacks: "default",
      output_config: { effort: "medium" },
      tools: [{ type: "web_search_20260209", name: "web_search", max_uses: 24 }],
      messages,
    });
    msg = await stream.finalMessage();
    all.push(...msg.content);
    if (msg.stop_reason !== "pause_turn") break;
    // Resume: same user message, the assistant turn so far; the server picks up where it paused.
    if (messages.length > 1) messages.pop();
    messages.push({ role: "assistant", content: [...all] });
  }
  if (msg.stop_reason === "refusal") throw new Error("Claude declined the search request");
  return { ...msg, content: all };
}

export function extractJsonArray(text) {
  const fence = text.match(/```json\s*([\s\S]*?)```/i);
  const raw = fence ? fence[1] : text.slice(text.indexOf("["), text.lastIndexOf("]") + 1);
  const arr = JSON.parse(raw);
  if (!Array.isArray(arr)) throw new Error("Search did not return a list");
  return arr;
}

const months = (a) => (Array.isArray(a) ? a.map(Number).filter((m) => m >= 1 && m <= 12) : []);
const num = (v) => (Number.isFinite(Number(v)) && v !== null && v !== "" ? Number(v) : null);

function cleanCandidate(c) {
  const str = (v, n = 600) => (typeof v === "string" ? v.trim().slice(0, n) : "");
  return {
    funder: str(c.funder, 160),
    funder_website: str(c.funder_website, 300),
    title: str(c.title, 200) || "Grant",
    url: /^https?:\/\//.test(c.url || "") ? str(c.url, 600) : "",
    amount_text: str(c.amount_text, 120),
    amount_max: num(c.amount_max),
    deadline: /^\d{4}-\d{2}-\d{2}$/.test(c.deadline || "") ? c.deadline : null,
    rolling: Boolean(c.rolling),
    open_months: months(c.open_months),
    due_months: months(c.due_months),
    location_scope: SCOPES.some((s) => s.id === c.location_scope) ? c.location_scope : null,
    budget_cap: num(c.budget_cap),
    min_years: num(c.min_years),
    types: Array.isArray(c.types) ? c.types.filter((t) => TYPES.some((x) => x.id === t)) : [],
    what_they_fund: str(c.what_they_fund),
    eligibility: str(c.eligibility),
    notes: str(c.notes),
    watched: Boolean(c.watched),
  };
}

/* ─── 4. link check ───────────────────────────────────────────────────────── */

export async function checkLink(url) {
  if (!url) return { ok: false, status: 0, note: "No link given" };
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 12000);
  try {
    const res = await fetch(url, {
      redirect: "follow",
      signal: ctrl.signal,
      headers: { "user-agent": "Mozilla/5.0 (compatible; SproutGrantsCheck/1.0)", accept: "text/html,*/*" },
    });
    const status = res.status;
    if (status >= 200 && status < 400) return { ok: true, status, final_url: res.url };
    if (status === 401 || status === 403 || status === 429) return { ok: null, status, note: "Site blocks automated checks; open it to confirm" };
    return { ok: false, status, note: `Link did not load (${status})` };
  } catch (e) {
    return { ok: false, status: 0, note: e?.name === "AbortError" ? "Link timed out" : "Link did not load" };
  } finally {
    clearTimeout(t);
  }
}

/* ─── 5. score ────────────────────────────────────────────────────────────── */

const ScoreSchema = z.object({
  results: z.array(z.object({
    key: z.string(),
    score: z.number(),
    angle: z.string(),
    tags: z.array(z.string()),
    eligibility: z.array(z.object({ text: z.string(), ok: z.enum(["yes", "no", "unknown"]) })),
  })),
});

async function score(anthropic, ctx, items) {
  if (!items.length) return new Map();
  const list = items.map((c) => ({
    key: c._key, funder: c.funder, title: c.title, amount: c.amount_text, deadline: c.deadline, rolling: c.rolling,
    what_they_fund: c.what_they_fund, eligibility: c.eligibility, notes: c.notes,
  }));
  const res = await anthropic.messages.parse({
    model: MODEL,
    max_tokens: 16000,
    output_config: { effort: "medium", format: zodOutputFormat(ScoreSchema) },
    messages: [{
      role: "user",
      content: `You score grant openings for Sprout Society. Be honest: a weak fit gets a low score.

ABOUT SPROUT SOCIETY
${profileBlock(ctx.profile, ctx.rules)}

PAST DISMISSALS (Max's reasons; score similar openings low and say why)
${dismissedBlock(ctx.leads)}

For each opening give:
- score: 0-100 fit (80+ = apply, 60-79 = worth a look, under 60 = probably not)
- angle: one or two sentences, in Sprout's voice, on how we would pitch it (no em dashes)
- tags: up to 3 short labels (e.g. "Women-led", "Microgrant", "General operating")
- eligibility: up to 4 requirement checks against Sprout, ok yes / no / unknown

OPENINGS
${JSON.stringify(list, null, 1)}`,
    }],
  });
  const out = new Map();
  for (const r of res.parsed_output?.results || []) out.set(r.key, r);
  return out;
}

/* ─── run ─────────────────────────────────────────────────────────────────── */

export const SCAN_MODES = ["watched", "new"];

/** Claim a scan for one mode (watched funders or new funders). Each mode runs in its own request. */
export async function startScan(trigger, mode) {
  if (!SCAN_MODES.includes(mode)) throw new Error("Unknown scan mode");
  const db = svc();
  const { data: running } = await db.from("sprout_grant_scans").select("id,started_at,counts").eq("status", "running");
  const mine = (running || []).filter((r) => r.counts?.mode === mode);
  const live = mine.filter((r) => Date.now() - Date.parse(r.started_at) < 10 * 60 * 1000);
  if (live.length) return { id: live[0].id, already: true };
  for (const r of mine) await db.from("sprout_grant_scans").update({ status: "failed", error: "Timed out", finished_at: new Date().toISOString() }).eq("id", r.id);
  const id = rid("gsc");
  const { error } = await db.from("sprout_grant_scans").insert({ id, trigger, counts: { mode } });
  if (error) throw new Error(error.message);
  return { id, already: false };
}

export async function runScan(scanId, mode) {
  const db = svc();
  const counts = { mode, found: 0, new: 0, filtered: 0, review: 0, dead_links: 0, by_rule: {} };
  try {
    const ctx = await loadContext();
    const anthropic = client();
    if (mode === "watched" && !ctx.funders.some((f) => f.watched)) {
      await db.from("sprout_grant_scans").update({ status: "done", counts, finished_at: new Date().toISOString() }).eq("id", scanId);
      return counts;
    }
    const msg = await runWithSearch(anthropic, discoverPrompt(ctx, mode));
    const text = msg.content.filter((b) => b.type === "text").map((b) => b.text).join("\n");
    let candidates;
    try { candidates = extractJsonArray(text); }
    catch { throw new Error("Could not read the search results"); }
    const cleaned = candidates.map(cleanCandidate).filter((c) => c.funder);
    counts.found = cleaned.length;

    const seen = new Set(ctx.leads.map((l) => l.dedupe_key));
    const fresh = [];
    for (const c of cleaned) {
      c._key = dedupeKey(c);
      if (seen.has(c._key)) continue;
      seen.add(c._key);
      fresh.push(c);
    }
    counts.new = fresh.length;

    const today = todayNY();
    for (const c of fresh) {
      const r = applyRules(c, ctx.rules, today);
      c._rule = r;
    }
    const passing = fresh.filter((c) => c._rule.keep);
    const links = await Promise.all(passing.map((c) => checkLink(c.url)));
    passing.forEach((c, i) => {
      c._link = { ...links[i], checked_at: new Date().toISOString() };
      if (c._link.ok === false) c._rule = { keep: false, rule: "link", reason: c._link.note };
    });
    const survivors = passing.filter((c) => c._rule.keep);
    const scores = await score(anthropic, ctx, survivors);

    // funders: match by normalized name, create when new
    const byName = new Map(ctx.funders.map((f) => [normName(f.name), f]));
    for (const c of fresh) {
      let f = byName.get(normName(c.funder));
      const patch = {
        website: c.funder_website || undefined,
        what_they_fund: c.what_they_fund || undefined,
        cycle: c.open_months.length || c.due_months.length ? { open: c.open_months, due: c.due_months } : undefined,
      };
      if (!f) {
        f = { id: `fnd_${slug(c.funder)}_${randomBytes(2).toString("hex")}`, name: c.funder, watched: false, data: {} };
        const data = Object.fromEntries(Object.entries({ ...patch, source: `Finder scan ${today}` }).filter(([, v]) => v !== undefined));
        const { error } = await db.from("sprout_funders").insert({ id: f.id, name: f.name, data });
        if (error) throw new Error("funder: " + error.message);
        f.data = data;
        byName.set(normName(c.funder), f);
      } else {
        const data = { ...f.data };
        for (const [k, v] of Object.entries(patch)) if (v !== undefined && !data[k]) data[k] = v;
        if (c.open_months.length || c.due_months.length) data.cycle = { open: c.open_months, due: c.due_months };
        await db.from("sprout_funders").update({ data, updated_at: new Date().toISOString() }).eq("id", f.id);
        f.data = data;
      }
      c._funder_id = f.id;
    }

    const rows = fresh.map((c) => {
      const s = scores.get(c._key);
      const keep = c._rule.keep;
      if (!keep) {
        counts.filtered++;
        counts.by_rule[c._rule.rule] = (counts.by_rule[c._rule.rule] || 0) + 1;
        if (c._rule.rule === "link") counts.dead_links++;
      }
      const status = keep ? (s ? "review" : "waiting") : "filtered";
      if (status === "review") counts.review++;
      return {
        id: rid("gld"),
        dedupe_key: c._key,
        funder_id: c._funder_id,
        funder_name: c.funder,
        title: c.title,
        url: c.url || null,
        status,
        score: s ? Math.max(0, Math.min(100, Math.round(s.score))) : null,
        reason: keep ? null : c._rule.reason,
        scan_id: scanId,
        data: {
          amount_text: c.amount_text, amount_max: c.amount_max, deadline: c.deadline, rolling: c.rolling,
          location_scope: c.location_scope, budget_cap: c.budget_cap, min_years: c.min_years, types: c.types,
          what_they_fund: c.what_they_fund, eligibility_text: c.eligibility, notes: c.notes,
          rule: keep ? null : c._rule.rule, link: c._link || null,
          angle: s?.angle || "", tags: s?.tags || [], eligibility: s?.eligibility || [],
        },
      };
    });
    if (rows.length) {
      const { error } = await db.from("sprout_grant_leads").insert(rows);
      if (error) throw new Error("leads: " + error.message);
    }
    await db.from("sprout_grant_scans").update({ status: "done", counts, finished_at: new Date().toISOString() }).eq("id", scanId);
    return counts;
  } catch (e) {
    console.error("grant scan failed:", e?.message || e);
    await db.from("sprout_grant_scans").update({ status: "failed", counts, error: String(e?.message || e).slice(0, 500), finished_at: new Date().toISOString() }).eq("id", scanId);
    throw e;
  }
}

/** Re-run the free rules over filtered and review leads after a rule edit. Never deletes. */
export async function recheckRules() {
  const db = svc();
  const ctx = await loadContext();
  const { data, error } = await db.from("sprout_grant_leads").select("id,status,score,data,funder_name,title,url").in("status", ["filtered", "review", "waiting"]);
  if (error) throw new Error(error.message);
  let revived = 0, newlyFiltered = 0;
  const today = todayNY();
  for (const l of data || []) {
    if (l.data?.rule === "link") continue; // a dead link is not a rule; leave it
    const c = { ...l.data, funder: l.funder_name, title: l.title, url: l.url };
    const r = applyRules(c, ctx.rules, today);
    if (l.status === "filtered" && r.keep) {
      await db.from("sprout_grant_leads").update({ status: l.score == null ? "waiting" : "review", reason: null, data: { ...l.data, rule: null } }).eq("id", l.id);
      revived++;
    } else if (l.status !== "filtered" && !r.keep) {
      await db.from("sprout_grant_leads").update({ status: "filtered", reason: r.reason, data: { ...l.data, rule: r.rule } }).eq("id", l.id);
      newlyFiltered++;
    }
  }
  return { revived, newlyFiltered };
}

/** Score leads that passed the rules but have no score yet (revived ones). */
export async function scoreWaiting() {
  const db = svc();
  const ctx = await loadContext();
  const { data } = await db.from("sprout_grant_leads").select("id,dedupe_key,funder_name,title,data").eq("status", "waiting").limit(20);
  if (!data?.length) return 0;
  const items = data.map((l) => ({ _key: l.dedupe_key, funder: l.funder_name, title: l.title, amount_text: l.data?.amount_text, deadline: l.data?.deadline, rolling: l.data?.rolling, what_they_fund: l.data?.what_they_fund, eligibility: l.data?.eligibility_text, notes: l.data?.notes }));
  const scores = await score(client(), ctx, items);
  for (const l of data) {
    const s = scores.get(l.dedupe_key);
    if (!s) continue;
    await db.from("sprout_grant_leads").update({
      status: "review", score: Math.max(0, Math.min(100, Math.round(s.score))),
      data: { ...l.data, angle: s.angle, tags: s.tags, eligibility: s.eligibility },
    }).eq("id", l.id);
  }
  return scores.size;
}
