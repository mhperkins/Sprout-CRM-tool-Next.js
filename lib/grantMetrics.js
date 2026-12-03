/**
 * grantMetrics.js — the proof-of-concept numbers for grant applications.
 *
 * Pure functions over the CRM's own records: events (with their Outcomes),
 * contacts (with their Membership), program submissions and showcase applications.
 * Nothing here writes. The Grant Metrics page and any future MCP tool share it.
 *
 * Counting rules:
 * - An event counts once its date has passed and it is not pending or cancelled.
 * - Repeating series count per date (each held date is its own night; see expandSeries).
 * - Attendance = everyone who used the space: events, rentals and space use (rehearsals etc.).
 *   Partner nights drop out only when includePartners is turned off.
 * - "Events held" counts community events only: not rentals, not space use. Rentals also get
 *   their own line (count and fees).
 * - Headcount: the number typed in the Outcomes tile wins. When it is blank, a host's
 *   impact-survey answer for that night fills it in; failing that, the
 *   sign-ins for that night (every sign-in sheet in the Drive folder) fill it in, but only when exactly one
 *   held event falls on that date (two events on one night cannot split the count).
 * - Members: people and organizations both count, each from its Membership section.
 * - Dues: payments logged in Membership sections plus dues collected at events
 *   (Outcomes). Log a payment in one place, not both, or it counts twice.
 * - An event with no headcount either way still counts as held, and is listed as missing.
 */

const monthKey = (iso) => (iso || "").slice(0, 7);
const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
export const monthLabel = (key) => { const [y, m] = key.split("-"); return `${MONTHS[Number(m) - 1]} ${y}`; };
const num = (v) => (v == null || v === "" ? null : Number(v));

import { occurrencesInRange } from "./recurrence.js";

export const hostedBy = (ev) => ev.outcomes?.hosted_by || "sprout";

/** Months from..to inclusive as "YYYY-MM" keys. */
export function monthsBetween(from, to) {
  const out = [];
  let [y, m] = from.slice(0, 7).split("-").map(Number);
  const [ty, tm] = to.slice(0, 7).split("-").map(Number);
  while (y < ty || (y === ty && m <= tm)) {
    out.push(`${y}-${String(m).padStart(2, "0")}`);
    m++; if (m > 12) { m = 1; y++; }
  }
  return out;
}

/** Was this contact an active (monthly/annual) member on a given date? */
export function memberOn(c, dateISO) {
  const m = c.membership;
  if (!m || m.plan === "day" || !m.start || m.start > dateISO) return false;
  if ((m.status || "active") === "active") return true;
  return !!m.end && m.end >= dateISO;
}

/** End-of-month date for a "YYYY-MM" key, capped at `cap`. */
const monthEnd = (key, cap) => {
  const [y, m] = key.split("-").map(Number);
  const last = new Date(Date.UTC(y, m, 0)).toISOString().slice(0, 10);
  return cap && last > cap ? cap : last;
};

/** The headcount used for each event: typed wins, then the host's survey answer, then that night's sign-ins. */
export function effectiveHeadcounts(heldEvents, signins = {}, surveyCounts = {}) {
  const perDate = {};
  // The door sheets are for one-time nights; a repeating event's date never takes them,
  // and it doesn't stop a one-time event on the same night from taking them either.
  heldEvents.filter(ev => !ev.seriesId).forEach(ev => { perDate[ev.event_date] = (perDate[ev.event_date] || 0) + 1; });
  const out = {};
  heldEvents.forEach(ev => {
    const typed = num(ev.outcomes?.headcount);
    if (typed != null) out[ev.id] = { n: typed, source: "typed" };
    else if (surveyCounts[ev.id] != null) out[ev.id] = { n: surveyCounts[ev.id], source: "survey" };
    else if (!ev.seriesId && signins[ev.event_date] && perDate[ev.event_date] === 1) out[ev.id] = { n: signins[ev.event_date], source: "kiosk" };
  });
  return out;
}

// Per-night numbers a repeating event keeps under outcomes.by_date; the series-level copies don't apply to one night.
const NIGHT_KEYS = ["headcount", "first_timers", "emails_collected", "artists", "members_attended", "dues_collected", "rental_paid", "rental_paid_date"];

/** Each held date of a repeating event, as its own event row: id "<event id>@<date>".
 *  People linked to the series count once (on its first date), so they don't read as repeat visitors. */
export function expandSeries(events, from, end) {
  const out = [];
  events.filter(ev => ev.recurrence?.frequency && ev.status !== "pending" && ev.status !== "cancelled").forEach(ev => {
    const base = { ...(ev.outcomes || {}) };
    const byDate = base.by_date || {};
    NIGHT_KEYS.forEach(k => delete base[k]);
    delete base.by_date;
    occurrencesInRange(ev, from, end).forEach((d, i) => {
      out.push({
        ...ev, id: `${ev.id}@${d}`, seriesId: ev.id, event_date: d, recurrence: null,
        contact_ids: i === 0 ? (ev.contact_ids || []) : [],
        outcomes: { ...base, quote: i === 0 ? base.quote : "", ...(byDate[d] || {}) },
      });
    });
  });
  return out;
}

export function computeGrantMetrics({ events = [], contacts = [], orgs = [], programEventIds = [], applications = [], signins = {}, surveyCounts = {}, surveyQuotes = [], donations = [], from, to, today, includePartners = true }) {
  const end = to < today ? to : today;
  const inRange = (d) => !!d && d >= from && d <= end;

  const past = events.filter(ev =>
    inRange(ev.event_date) && !ev.recurrence?.frequency && ev.status !== "pending" && ev.status !== "cancelled")
    .concat(expandSeries(events, from, end));
  const partnerOk = (ev) => hostedBy(ev) !== "partner" || includePartners;
  // Events: community events (not rentals, not space use). Attendance: everyone who used the
  // space that night, whatever the reason (events, rentals, rehearsals and other space use).
  const counted = past.filter(ev => ev.kind !== "space_use" && hostedBy(ev) !== "rental" && partnerOk(ev));
  const rentals = past.filter(ev => hostedBy(ev) === "rental");
  const inSpace = past.filter(partnerOk);
  const heads = effectiveHeadcounts(past, signins, surveyCounts);
  const headOf = (ev) => heads[ev.id]?.n ?? null;
  // Emails taken at an event: a typed number wins, else that night's door sign-ins
  // (one-time nights only, and only when one such night falls on that date).
  const oneTimeOn = {};
  past.filter(ev => !ev.seriesId).forEach(ev => { oneTimeOn[ev.event_date] = (oneTimeOn[ev.event_date] || 0) + 1; });
  const emailsAt = (ev) => num(ev.outcomes?.emails_collected)
    ?? (!ev.seriesId && oneTimeOn[ev.event_date] === 1 ? (signins[ev.event_date] || 0) : 0);

  const artistsBy = {};
  programEventIds.forEach(id => { artistsBy[id] = (artistsBy[id] || 0) + 1; });
  // A typed number in Outcomes wins; blank falls back to Program submissions.
  const artistsOf = (ev) => num(ev.outcomes?.artists) ?? (artistsBy[ev.id] || 0);

  // People: how many counted events each linked contact appears on.
  const visits = {};
  counted.forEach(ev => (ev.contact_ids || []).forEach(id => { visits[id] = (visits[id] || 0) + 1; }));
  const unique = Object.keys(visits).length;
  const repeat = Object.values(visits).filter(n => n > 1).length;

  const withCount = inSpace.filter(ev => headOf(ev) != null);
  const missing = inSpace.filter(ev => headOf(ev) == null);
  const fromSheet = inSpace.filter(ev => heads[ev.id]?.source === "kiosk");
  const sum = (list, key) => list.reduce((s, ev) => s + (num(ev.outcomes?.[key]) || 0), 0);

  const apps = applications.filter(a => inRange((a.created_at || "").slice(0, 10)));

  // Members can be people or organizations; both carry the same membership shape.
  const memberRecs = contacts.concat(orgs);
  const payments = [];
  memberRecs.forEach(c => (c.membership?.payments || []).forEach(p => payments.push({ ...p, plan: c.membership.plan })));
  const paysInRange = payments.filter(p => inRange(p.date));
  const dayPasses = memberRecs.filter(c => c.membership?.plan === "day" && inRange(c.membership.start)).length;
  const newMembers = memberRecs.filter(c => c.membership && c.membership.plan !== "day" && inRange(c.membership.start)).length;

  // Donations (Givebutter, dues left out). First-time = their first gift ever falls in this range.
  const gifts = donations.filter(d => inRange(d.date));
  const firstGift = {};
  donations.forEach(d => { if (!firstGift[d.donor] || d.date < firstGift[d.donor]) firstGift[d.donor] = d.date; });
  const donors = new Set(gifts.map(d => d.donor));
  const byCampaign = {};
  gifts.forEach(d => { const c = byCampaign[d.campaign] = byCampaign[d.campaign] || { campaign: d.campaign, gifts: 0, total: 0 }; c.gifts++; c.total += d.amount; });
  const donationTotal = gifts.reduce((s, d) => s + d.amount, 0);

  // Email list: every unique email in the CRM. "New" = contacts added in this range, minus the
  // 2026-06-09 import of older Funraise / Campaign Monitor lists (those people aren't new).
  const BULK_TAG = "email_list_import_2026_06_09";
  const emailOf = (c) => (c.email || "").trim().toLowerCase();
  const listEmails = new Set(contacts.map(emailOf).filter(Boolean));
  const newEmails = new Set(contacts
    .filter(c => emailOf(c) && inRange((c.createdAt || "").slice(0, 10)) && !(c.tags || []).includes(BULK_TAG))
    .map(emailOf));

  const months = monthsBetween(from, end).map(key => {
    const evs = counted.filter(ev => monthKey(ev.event_date) === key);
    const rs = rentals.filter(ev => monthKey(ev.event_date) === key);
    const all = inSpace.filter(ev => monthKey(ev.event_date) === key);
    return {
      key,
      label: monthLabel(key),
      events: evs.length,
      attendance: all.reduce((s, ev) => s + (headOf(ev) || 0), 0),
      missing: all.filter(ev => headOf(ev) == null).length,
      firstTimers: all.reduce((s, ev) => s + (num(ev.outcomes?.first_timers) || 0), 0),
      artists: evs.reduce((s, ev) => s + artistsOf(ev), 0),
      members: memberRecs.filter(c => memberOn(c, monthEnd(key, end))).length,
      dues: paysInRange.filter(p => monthKey(p.date) === key).reduce((s, p) => s + Number(p.amount || 0), 0)
        + all.reduce((s, ev) => s + (num(ev.outcomes?.dues_collected) || 0), 0),
      donations: gifts.filter(d => monthKey(d.date) === key).reduce((s, d) => s + d.amount, 0),
      rentals: rs.length,
      rentalFees: rs.reduce((s, ev) => s + (num(ev.outcomes?.rental_fee) || 0), 0),
      // Per-event rows for the month's dropdown, counted events and rentals by date.
      list: all.slice().sort((a, b) => a.event_date.localeCompare(b.event_date)).map(ev => ({
        id: ev.id, eventId: ev.seriesId || ev.id, series: !!ev.seriesId, name: ev.name, date: ev.event_date, hosted: hostedBy(ev), spaceUse: ev.kind === "space_use",
        attendance: headOf(ev), source: heads[ev.id]?.source || null,
        typed: num(ev.outcomes?.headcount), signins: signins[ev.event_date] ?? null,
        firstTimers: num(ev.outcomes?.first_timers),
        artists: artistsOf(ev), artistsTyped: num(ev.outcomes?.artists), artistsProgram: artistsBy[ev.id] || 0,
        membersAttended: num(ev.outcomes?.members_attended), duesCollected: num(ev.outcomes?.dues_collected),
        rentalFeeAny: num(ev.outcomes?.rental_fee),
        rentalFee: hostedBy(ev) === "rental" ? num(ev.outcomes?.rental_fee) : null,
      })),
    };
  });

  // How people heard, among the unique people who came.
  const heard = {};
  const byId = new Map(contacts.map(c => [c.id, c]));
  Object.keys(visits).forEach(id => {
    const c = byId.get(id);
    const h = (c?.how_heard || "").trim();
    if (h) { const k = h.toLowerCase(); heard[k] = heard[k] || { label: h, n: 0 }; heard[k].n++; }
  });

  return {
    from, to: end,
    events: counted.length,
    partnerEvents: past.filter(ev => hostedBy(ev) === "partner").length,
    memberEvents: counted.filter(ev => hostedBy(ev) === "member").length,
    attendance: withCount.reduce((s, ev) => s + headOf(ev), 0),
    fromSheet: fromSheet.map(ev => ({ id: ev.id, name: ev.name, date: ev.event_date, n: headOf(ev) })),
    firstTimers: sum(withCount, "first_timers"),
    emails: counted.reduce((s, ev) => s + emailsAt(ev), 0),
    emailList: listEmails.size,
    newEmails: newEmails.size,
    missing: missing.map(ev => ({ id: ev.id, name: ev.name, date: ev.event_date })),
    unique, repeat,
    repeatRate: unique ? Math.round((repeat / unique) * 100) : 0,
    artists: counted.reduce((s, ev) => s + artistsOf(ev), 0),
    applications: apps.length,
    activeMembers: memberRecs.filter(c => memberOn(c, end)).length,
    activeOrgMembers: orgs.filter(o => memberOn(o, end)).length,
    newMembers, dayPasses,
    dues: paysInRange.reduce((s, p) => s + Number(p.amount || 0), 0)
      + inSpace.reduce((s, ev) => s + (num(ev.outcomes?.dues_collected) || 0), 0),
    donations: {
      total: donationTotal, gifts: gifts.length, donors: donors.size,
      firstTime: [...donors].filter(k => inRange(firstGift[k])).length,
      average: gifts.length ? donationTotal / gifts.length : 0,
      byCampaign: Object.values(byCampaign).sort((a, b) => b.total - a.total),
    },
    rentals: rentals.length,
    rentalFees: sum(rentals, "rental_fee"),
    rentalsUnpaid: rentals.filter(ev => num(ev.outcomes?.rental_fee) && !ev.outcomes?.rental_paid).length,
    months,
    // Outcomes-tile quotes plus impact-survey testimonials the person said we can share.
    quotes: inSpace
      .filter(ev => (ev.outcomes?.quote || "").trim())
      .map(ev => ({ text: ev.outcomes.quote.trim(), event: ev.name, date: ev.event_date }))
      .concat(surveyQuotes.filter(q => inRange(q.date)))
      .sort((a, b) => b.date.localeCompare(a.date)),
    heard: Object.values(heard).sort((a, b) => b.n - a.n).slice(0, 6),
    heardTotal: Object.values(heard).reduce((s, h) => s + h.n, 0),
  };
}

const fmtD = (iso) => new Date(iso + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
const money = (n) => "$" + Math.round(n).toLocaleString();

/** Plain text Danielle can paste into an application. Only states numbers that exist. */
export function metricsToText(m, orgName = "Sprout Society") {
  const lines = [`${orgName} · ${fmtD(m.from)} to ${fmtD(m.to)}`];
  lines.push(`${m.events} community events held` + (m.memberEvents ? ` (${m.memberEvents} hosted by members)` : ""));
  if (m.attendance) lines.push(`${m.attendance.toLocaleString()} total attendance across every use of the space (events, rentals, rehearsals and more)`);
  if (m.unique) lines.push(`${m.unique} unique people on our event lists · ${m.repeatRate}% came back for a second event`);
  if (m.firstTimers) lines.push(`${m.firstTimers} first-time guests`);
  if (m.emailList) lines.push(`${m.emailList.toLocaleString()} people on our email list` + (m.newEmails ? ` · ${m.newEmails} added in this period` : ""));
  if (m.artists || m.applications) lines.push([m.artists && `${m.artists} artists and performers featured`, m.applications && `${m.applications} applied to show`].filter(Boolean).join(" · "));
  if (m.activeMembers || m.newMembers) lines.push(`${m.activeMembers} active members` + (m.newMembers ? ` · ${m.newMembers} joined in this period` : "") + (m.dues ? ` · ${money(m.dues)} in dues` : ""));
  if (m.donations?.gifts) lines.push(`${money(m.donations.total)} donated by ${m.donations.donors} donors (${m.donations.gifts} gifts` + (m.donations.firstTime ? `, ${m.donations.firstTime} first-time donors` : "") + ")");
  if (m.rentals) lines.push(`${m.rentals} space rentals` + (m.rentalFees ? ` (${money(m.rentalFees)} in fees)` : ""));
  if (m.missing.length) lines.push(`(${m.missing.length} nights have no headcount recorded yet, so attendance is a floor.)`);
  return lines.join("\n");
}
