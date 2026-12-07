// lib/grantsDigest.js — SERVER ONLY. The Grants part of the 9am email: openings waiting in the
// Finder (new ones flagged), grant deadlines in the next 30 days, and watched funders whose cycle
// opens or closes this month.

import { svc } from "./portalDb";
import { daysBetween, isISO, grantGroup } from "./grantsRules";

export async function fetchGrantDigest(today) {
  const db = svc();
  const [leads, grants, funders] = await Promise.all([
    db.from("sprout_grant_leads").select("funder_name,title,score,created_at,data").eq("status", "review"),
    db.from("sprout_grants").select("data"),
    db.from("sprout_funders").select("id,name,data").eq("watched", true),
  ]);
  for (const r of [leads, grants, funders]) if (r.error) throw new Error(r.error.message);
  const dayAgo = Date.now() - 26 * 3600 * 1000;
  const review = (leads.data || []).map((l) => ({
    funder: l.funder_name, title: l.title, score: l.score, deadline: l.data?.deadline || null,
    isNew: Date.parse(l.created_at) > dayAgo,
  })).sort((a, b) => (b.isNew - a.isNew) || ((b.score ?? -1) - (a.score ?? -1)));

  const gs = (grants.data || []).map((r) => r.data);
  const active = gs.filter((g) => grantGroup(g, today) === "active");
  const deadlines = active.filter((g) => isISO(g.deadline) && daysBetween(today, g.deadline) <= 30)
    .map((g) => ({ funder: g.funder, name: g.grantName, deadline: g.deadline, days: daysBetween(today, g.deadline), stage: g.stage || "intake" }))
    .sort((a, b) => a.days - b.days);

  const month = Number(today.slice(5, 7));
  const activeFunders = new Set(active.map((g) => g.funder_id));
  const inReview = new Set((leads.data || []).map((l) => (l.funder_name || "").toLowerCase()));
  // Skip funders already waiting in the Finder, and monthly or year-round ones (they would
  // show up every single morning).
  const cycles = (funders.data || []).filter((f) => !activeFunders.has(f.id) && !inReview.has(f.name.toLowerCase())).map((f) => {
    const c = f.data?.cycle || {};
    if (new Set([...(c.open || []), ...(c.due || [])]).size >= 10) return null;
    if ((c.due || []).includes(month)) return { name: f.name, note: "due this month" };
    if ((c.open || []).includes(month)) return { name: f.name, note: "open this month" };
    return null;
  }).filter(Boolean);

  return { review, deadlines, cycles };
}
