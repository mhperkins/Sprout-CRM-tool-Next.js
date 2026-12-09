// lib/grantsImport.js — the Finder pipeline WITHOUT any paid API call.
// Claude Code does the searching and scoring under the Max plan (the /grants skill), writes the
// results to a JSON file, and scripts/grants/import.mjs hands them to importCandidates():
//   1. clean     keep only known fields, real https links, valid dates and enum values
//   2. dedupe    against every lead ever seen (nothing is added twice)
//   3. rules     the free filter (lib/grantsRules.js); filtered leads keep their reason
//   4. link      the tool opens each application page itself; a dead link is filtered
//   5. save      funders + leads + one sprout_grant_scans row with the counts
// Every function takes the Supabase client, so it runs from a node script (service role) or a
// route handler alike. Explicit .js imports so plain node can load it.

import { randomBytes } from "crypto";
import { applyRules, dedupeKey, normName, todayNY, withDefaults, SCOPES, TYPES } from "./grantsRules.js";

const rid = (p) => `${p}_${randomBytes(6).toString("hex")}`;
const slug = (s) => String(s || "").toLowerCase().replace(/\(.*?\)/g, "").replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 48);
const nowIso = () => new Date().toISOString();

/* ─── context (what Claude Code reads before a scan) ──────────────────────── */

export async function loadContext(db) {
  const [rules, profile, funders, leads] = await Promise.all([
    db.from("sprout_grant_settings").select("data").eq("id", "rules").maybeSingle(),
    db.from("sprout_profile").select("data").eq("id", "profile").maybeSingle(),
    db.from("sprout_funders").select("id,name,watched,data"),
    db.from("sprout_grant_leads").select("id,dedupe_key,funder_name,title,status,score,reason,decided_at,data").order("decided_at", { ascending: false, nullsFirst: false }),
  ]);
  for (const r of [rules, profile, funders, leads]) if (r.error) throw new Error(r.error.message);
  return {
    today: todayNY(),
    rules: withDefaults(rules.data?.data),
    profile: profile.data?.data || {},
    funders: funders.data || [],
    leads: leads.data || [],
  };
}

/* ─── 1. clean ────────────────────────────────────────────────────────────── */

const months = (a) => (Array.isArray(a) ? a.map(Number).filter((m) => m >= 1 && m <= 12) : []);
const num = (v) => (v !== null && v !== "" && Number.isFinite(Number(v)) ? Number(v) : null);
const str = (v, n = 600) => (typeof v === "string" ? v.trim().slice(0, n) : "");

export function cleanCandidate(c) {
  const sc = num(c.score);
  return {
    funder: str(c.funder, 160),
    funder_website: /^https?:\/\//.test(c.funder_website || "") ? str(c.funder_website, 300) : "",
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
    score: sc == null ? null : Math.max(0, Math.min(100, Math.round(sc))),
    angle: str(c.angle, 600),
    tags: Array.isArray(c.tags) ? c.tags.map((t) => str(t, 40)).filter(Boolean).slice(0, 3) : [],
    checks: cleanChecks(c.checks),
  };
}

function cleanChecks(a) {
  if (!Array.isArray(a)) return [];
  return a.slice(0, 4).map((x) => ({ text: str(x?.text, 200), ok: ["yes", "no", "unknown"].includes(x?.ok) ? x.ok : "unknown" })).filter((x) => x.text);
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

/* ─── run ─────────────────────────────────────────────────────────────────── */

/**
 * Import one scan's candidates. `dryRun` reports what would happen and writes nothing.
 * Returns { scanId, counts, rows } (rows = what was or would be saved, for the summary).
 */
export async function importCandidates(db, rawCandidates, { trigger = "manual", mode = "both", dryRun = false } = {}) {
  if (!Array.isArray(rawCandidates)) throw new Error("Expected a JSON array of openings");
  const ctx = await loadContext(db);
  const counts = { mode, source: "claude_code", found: 0, new: 0, filtered: 0, review: 0, waiting: 0, dead_links: 0, by_rule: {} };
  const scanId = rid("gsc");
  if (!dryRun) {
    const { error } = await db.from("sprout_grant_scans").insert({ id: scanId, trigger, counts: { mode, source: "claude_code" } });
    if (error) throw new Error(error.message);
  }
  try {
    const cleaned = rawCandidates.map(cleanCandidate).filter((c) => c.funder);
    counts.found = cleaned.length;

    const seen = new Set(ctx.leads.map((l) => l.dedupe_key));
    const fresh = [];
    const skipped = [];
    for (const c of cleaned) {
      c._key = dedupeKey(c);
      if (seen.has(c._key)) { skipped.push(`${c.funder}: ${c.title}`); continue; }
      seen.add(c._key);
      fresh.push(c);
    }
    counts.new = fresh.length;

    for (const c of fresh) c._rule = applyRules(c, ctx.rules, ctx.today);
    const passing = fresh.filter((c) => c._rule.keep);
    const links = await Promise.all(passing.map((c) => checkLink(c.url)));
    passing.forEach((c, i) => {
      c._link = { ...links[i], checked_at: nowIso() };
      if (c._link.ok === false) c._rule = { keep: false, rule: "link", reason: c._link.note };
    });

    // funders: match by normalized name, create when new
    const byName = new Map(ctx.funders.map((f) => [normName(f.name), f]));
    for (const c of fresh) {
      let f = byName.get(normName(c.funder));
      const patch = {
        website: c.funder_website || undefined,
        what_they_fund: c.what_they_fund || undefined,
      };
      const cycle = c.open_months.length || c.due_months.length ? { open: c.open_months, due: c.due_months } : undefined;
      if (!f) {
        f = { id: `fnd_${slug(c.funder)}_${randomBytes(2).toString("hex")}`, name: c.funder, watched: false, data: {} };
        const data = Object.fromEntries(Object.entries({ ...patch, cycle, source: `Finder scan ${ctx.today}` }).filter(([, v]) => v !== undefined));
        if (!dryRun) {
          const { error } = await db.from("sprout_funders").insert({ id: f.id, name: f.name, data });
          if (error) throw new Error("funder: " + error.message);
        }
        f.data = data;
        f._new = true;
        byName.set(normName(c.funder), f);
      } else if (!dryRun) {
        const data = { ...f.data };
        for (const [k, v] of Object.entries(patch)) if (v !== undefined && !data[k]) data[k] = v;
        if (cycle) data.cycle = cycle;
        const { error } = await db.from("sprout_funders").update({ data, updated_at: nowIso() }).eq("id", f.id);
        if (error) throw new Error("funder: " + error.message);
        f.data = data;
      }
      c._funder_id = f.id;
      c._funder_new = Boolean(f._new);
    }

    const rows = fresh.map((c) => {
      const keep = c._rule.keep;
      if (!keep) {
        counts.filtered++;
        counts.by_rule[c._rule.rule] = (counts.by_rule[c._rule.rule] || 0) + 1;
        if (c._rule.rule === "link") counts.dead_links++;
      }
      const status = keep ? (c.score != null ? "review" : "waiting") : "filtered";
      if (status === "review") counts.review++;
      if (status === "waiting") counts.waiting++;
      return {
        id: rid("gld"),
        dedupe_key: c._key,
        funder_id: c._funder_id,
        funder_name: c.funder,
        title: c.title,
        url: c.url || null,
        status,
        score: keep ? c.score : null,
        reason: keep ? null : c._rule.reason,
        scan_id: dryRun ? null : scanId,
        data: {
          amount_text: c.amount_text, amount_max: c.amount_max, deadline: c.deadline, rolling: c.rolling,
          location_scope: c.location_scope, budget_cap: c.budget_cap, min_years: c.min_years, types: c.types,
          what_they_fund: c.what_they_fund, eligibility_text: c.eligibility, notes: c.notes,
          rule: keep ? null : c._rule.rule, link: c._link || null,
          angle: c.angle || "", tags: c.tags, eligibility: c.checks,
        },
      };
    });
    if (rows.length && !dryRun) {
      const { error } = await db.from("sprout_grant_leads").insert(rows);
      if (error) throw new Error("leads: " + error.message);
    }
    if (!dryRun) await db.from("sprout_grant_scans").update({ status: "done", counts, finished_at: nowIso() }).eq("id", scanId);
    return { scanId: dryRun ? null : scanId, counts, rows, skipped, newFunders: fresh.filter((c) => c._funder_new).map((c) => c.funder) };
  } catch (e) {
    if (!dryRun) await db.from("sprout_grant_scans").update({ status: "failed", counts, error: String(e?.message || e).slice(0, 500), finished_at: nowIso() }).eq("id", scanId);
    throw e;
  }
}

/** Score leads that passed the rules but have no score yet. items: [{ id, score, angle, tags, checks }]. */
export async function scoreLeads(db, items) {
  let n = 0;
  for (const it of items || []) {
    const s = num(it.score);
    if (!it.id || s == null) continue;
    const { data: l, error } = await db.from("sprout_grant_leads").select("id,status,data").eq("id", it.id).maybeSingle();
    if (error) throw new Error(error.message);
    if (!l || (l.status !== "waiting" && l.status !== "review")) continue;
    const { error: e2 } = await db.from("sprout_grant_leads").update({
      status: "review",
      score: Math.max(0, Math.min(100, Math.round(s))),
      data: { ...l.data, angle: str(it.angle, 600), tags: Array.isArray(it.tags) ? it.tags.slice(0, 3) : [], eligibility: cleanChecks(it.checks) },
    }).eq("id", l.id);
    if (e2) throw new Error(e2.message);
    n++;
  }
  return n;
}

/** Re-run the free rules over filtered and review leads after a rule edit. Never deletes. */
export async function recheckRules(db) {
  const ctx = await loadContext(db);
  let revived = 0, newlyFiltered = 0;
  for (const l of ctx.leads) {
    if (!["filtered", "review", "waiting"].includes(l.status)) continue;
    if (l.data?.rule === "link") continue; // a dead link is not a rule; leave it
    const c = { ...l.data, funder: l.funder_name, title: l.title };
    const r = applyRules(c, ctx.rules, ctx.today);
    if (l.status === "filtered" && r.keep) {
      const { error } = await db.from("sprout_grant_leads").update({ status: l.score == null ? "waiting" : "review", reason: null, data: { ...l.data, rule: null } }).eq("id", l.id);
      if (error) throw new Error(error.message);
      revived++;
    } else if (l.status !== "filtered" && !r.keep) {
      const { error } = await db.from("sprout_grant_leads").update({ status: "filtered", reason: r.reason, data: { ...l.data, rule: r.rule } }).eq("id", l.id);
      if (error) throw new Error(error.message);
      newlyFiltered++;
    }
  }
  return { revived, newlyFiltered };
}
