// lib/grantsRules.js — shared by the scan (server) and the Grants page (browser).
// The free filter that runs before Claude scores anything, plus small date helpers.
// Nothing here deletes: a filtered lead keeps its reason and can come back when a rule changes.

export const SCOPES = [
  { id: "nyc", label: "New York City" },
  { id: "new_york_state", label: "New York State" },
  { id: "national", label: "National (open to NYC)" },
  { id: "other_state", label: "Another state or region" },
  { id: "international", label: "International" },
];

export const TYPES = [
  { id: "general_operating", label: "General operating" },
  { id: "program", label: "Program" },
  { id: "arts", label: "Arts and culture" },
  { id: "microgrant", label: "Microgrant" },
  { id: "event", label: "Event or project" },
  { id: "capital", label: "Capital or building" },
  { id: "research", label: "Research" },
  { id: "clinical", label: "Clinical or medical" },
  { id: "individual_only", label: "Individuals only" },
  { id: "other", label: "Other" },
];

export const DEFAULT_RULES = {
  scopes: ["nyc", "new_york_state", "national"],
  our_budget: 100000,
  founded_year: 2019,
  min_days_to_deadline: 21,
  never_types: ["capital", "research", "clinical", "individual_only"],
  looking_for:
    "General operating support first, then social connection and loneliness, then community space and the arts, then women-led organizations. Microgrants are welcome. Sprout Society is a Bushwick, Brooklyn nonprofit third place: free and low-cost space where artists, musicians and neighbors gather, plus the Seed Fund for community builders.",
};

export const withDefaults = (r) => ({ ...DEFAULT_RULES, ...(r || {}) });

/** Today in New York as YYYY-MM-DD. */
export function todayNY(d = new Date()) {
  const p = new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(d);
  const g = (t) => p.find((x) => x.type === t).value;
  return `${g("year")}-${g("month")}-${g("day")}`;
}

export const isISO = (s) => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s);

/** Whole days from a to b (both YYYY-MM-DD). */
export function daysBetween(a, b) {
  return Math.round((Date.parse(b + "T12:00:00Z") - Date.parse(a + "T12:00:00Z")) / 86400000);
}

const money = (n) => "$" + Number(n).toLocaleString("en-US");
const label = (list, id) => list.find((x) => x.id === id)?.label || id;

/**
 * Check one candidate against the rules. Returns { keep, rule, reason }.
 * rule is one of scope | budget | years | deadline | never, used for the per-rule counts.
 */
export function applyRules(c, rules, today = todayNY()) {
  const r = withDefaults(rules);
  if (c.location_scope && !r.scopes.includes(c.location_scope))
    return { keep: false, rule: "scope", reason: `Outside our area (${label(SCOPES, c.location_scope)})` };
  if (Number.isFinite(c.budget_cap) && c.budget_cap > 0 && c.budget_cap < r.our_budget)
    return { keep: false, rule: "budget", reason: `Only for budgets under ${money(c.budget_cap)}` };
  const yearsOld = Number(today.slice(0, 4)) - Number(r.founded_year);
  if (Number.isFinite(c.min_years) && c.min_years > yearsOld)
    return { keep: false, rule: "years", reason: `Needs ${c.min_years} years in operation (we have ${yearsOld})` };
  if (isISO(c.deadline) && !c.rolling) {
    const d = daysBetween(today, c.deadline);
    if (d < 0) return { keep: false, rule: "deadline", reason: `Deadline passed (${c.deadline})` };
    if (d < r.min_days_to_deadline) return { keep: false, rule: "deadline", reason: `Due in ${d} days, under our ${r.min_days_to_deadline}-day minimum` };
  }
  const hit = (c.types || []).find((t) => r.never_types.includes(t));
  if (hit) return { keep: false, rule: "never", reason: `We never apply for: ${label(TYPES, hit)}` };
  return { keep: true, rule: null, reason: null };
}

/** Stable key so the same opening is never added twice. */
export function dedupeKey(c) {
  if (c.url) {
    try {
      const u = new URL(c.url);
      return (u.hostname.replace(/^www\./, "") + u.pathname.replace(/\/+$/, "")).toLowerCase();
    } catch { /* fall through */ }
  }
  return `${String(c.funder || "").toLowerCase().trim()}|${String(c.title || "").toLowerCase().trim()}`;
}

export const normName = (s) => String(s || "").toLowerCase().replace(/\(.*?\)/g, "").replace(/^the\s+/, "").replace(/[^a-z0-9]+/g, " ").trim();

export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Pipeline grouping for one grant (opening). */
export function grantGroup(g, today = todayNY()) {
  const s = g.status || "not_started";
  if (s === "awarded" || s === "rejected" || s === "submitted") return "submitted";
  if (isISO(g.deadline) && g.deadline < today) return "missed";
  return "active";
}

export const GRANT_STATUS = [
  { id: "not_started", label: "Not started" },
  { id: "in_progress", label: "In progress" },
  { id: "future", label: "Future cycle" },
  { id: "submitted", label: "Submitted" },
  { id: "awarded", label: "Awarded" },
  { id: "rejected", label: "Not funded" },
];

export const STAGES = [
  { id: "intake", label: "Intake" },
  { id: "strategy", label: "Strategy" },
  { id: "draft", label: "Draft" },
  { id: "signoff", label: "Sign off" },
];
