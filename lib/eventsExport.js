// lib/eventsExport.js — the rows for the "Export to Google Sheet" button on Events.
//
// Pure: takes CRM records, returns one table (header first), one row per night:
//   - A one-time event is one row.
//   - A repeating event is one row per date: every past date, plus future dates up to
//     AHEAD_DAYS out (an open-ended weekly series would otherwise never end).
//   - A "space use" record (rehearsals and other non-events) is ONE row however many
//     sessions it has: the date range, the session count, and totals across sessions.
// That night's numbers sit on its row. Headcount follows Grant Metrics: typed wins, else
// that night's door sign-ins when exactly one event was held that night.

import { effectiveHeadcounts, hostedBy } from "./grantMetrics.js";
import { occurrencesInRange } from "./recurrence.js";
import { pickOrganizer } from "./eventPortal.js";
import { addDays } from "./booking.js";

export const AHEAD_DAYS = 90;
const HOSTED = { sprout: "Sprout", member: "Member", partner: "Partner", rental: "Rental" };
const STATUS = { pending: "Pending", upcoming: "Upcoming", completed: "Completed", cancelled: "Cancelled" };
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const NIGHT_KEYS = ["headcount", "first_timers", "emails_collected", "artists", "members_attended", "dues_collected", "rental_fee", "rental_paid"];
const num = (v) => (v == null || v === "" ? null : Number(v));
const blank = (v) => (v == null ? "" : v);
const dayOf = (iso) => (iso ? DAYS[new Date(`${iso}T12:00:00Z`).getUTCDay()] : "");

/** "18:30" → "6:30pm" */
export function fmtTime(t) {
  if (!t || !/^\d{1,2}:\d{2}/.test(t)) return "";
  let [h, m] = t.split(":").map(Number);
  const ap = h >= 12 ? "pm" : "am";
  h = h % 12 || 12;
  return m ? `${h}:${String(m).padStart(2, "0")}${ap}` : `${h}${ap}`;
}

const isSeries = (ev) => !!ev.recurrence?.frequency;
const firstDate = (ev) => (ev.recurrence?.frequency === "dates" ? [...(ev.recurrence.dates || [])].sort()[0] : null) || ev.event_date || null;

/** One night of an event: { id, seriesId?, ev, event_date, outcomes }. */
function nightsOf(ev, today) {
  if (!isSeries(ev)) {
    return [{ id: ev.id, ev, event_date: ev.event_date || "", outcomes: ev.outcomes || {} }];
  }
  const start = firstDate(ev);
  if (!start) return [];
  const base = { ...(ev.outcomes || {}) };
  const byDate = base.by_date || {};
  NIGHT_KEYS.forEach((k) => delete base[k]);
  delete base.by_date;
  return occurrencesInRange(ev, start, addDays(today, AHEAD_DAYS)).map((d) => ({
    id: `${ev.id}@${d}`, seriesId: ev.id, ev, event_date: d, outcomes: { ...base, ...(byDate[d] || {}) },
  }));
}

const isHeld = (n, today) => n.event_date && n.event_date <= today && n.ev.status !== "pending" && n.ev.status !== "cancelled";

function nightStatus(n, today) {
  const s = n.ev.status;
  if (!n.seriesId) return STATUS[s] || s || "";
  if (s === "cancelled" || s === "pending") return STATUS[s];
  return n.event_date <= today ? "Completed" : "Upcoming";
}

const sourceLabel = (src) => (src === "kiosk" ? "Door sign-ins" : src === "survey" ? "Host survey" : "Typed");

export const HEADER = ["Date", "Day", "Event", "Type", "Status", "Hosted by", "Start", "End", "Location", "Host", "Host email", "Host phone", "Organization",
  "Attendance", "Attendance from", "First-timers", "Emails collected", "Artists", "Members who came", "Dues collected ($)", "Rental fee ($)", "Rental paid",
  "Dates waiting for approval", "Host portal", "CRM id"];

/**
 * @param events        merged event records
 * @param contacts      contacts linked to those events (for the host)
 * @param orgs          all orgs
 * @param portals       [{event_id, token}]
 * @param waiting       { event_id: booking dates waiting for approval }
 * @param programCounts { event_id: program submissions }
 * @param signins       { 'YYYY-MM-DD': unique door sign-ins }
 * @param today         'YYYY-MM-DD' in New York
 * @param origin        app origin for portal links
 * @returns rows[][] with the header first, newest date first
 */
export function buildEventsExport({ events = [], contacts = [], orgs = [], portals = [], waiting = {}, programCounts = {}, signins = {}, today, origin = "" }) {
  const orgById = new Map(orgs.map((o) => [o.id, o]));
  const portalBy = new Map(portals.map((p) => [p.event_id, p.token]));

  const nightsBy = new Map(events.map((ev) => [ev.id, nightsOf(ev, today)]));
  const held = [...nightsBy.values()].flat().filter((n) => isHeld(n, today));
  const counts = effectiveHeadcounts(held, signins);

  // Columns every row of an event shares.
  const shared = (ev) => {
    const host = pickOrganizer(ev, contacts);
    const org = orgById.get(host?.org_ids?.[0] || host?.org_id);
    const token = portalBy.get(ev.id);
    return {
      hosted: HOSTED[hostedBy(ev)] || "Sprout",
      type: ev.kind === "space_use" ? "Space use" : "Event",
      host: host ? [host.first_name, host.last_name].filter(Boolean).join(" ") : "",
      email: host?.email || "",
      phone: host?.phone || "",
      org: org?.name || "",
      waiting: waiting[ev.id] || "",
      portal: token && origin ? `${origin}/portal/${token}` : "",
    };
  };

  const out = [];
  events.forEach((ev) => {
    const s = shared(ev);
    const nights = nightsBy.get(ev.id) || [];
    const tail = [s.waiting, s.portal, ev.id];

    // Space use: one row for the whole run.
    if (ev.kind === "space_use") {
      const dates = nights.map((n) => n.event_date).filter(Boolean).sort();
      const done = nights.filter((n) => isHeld(n, today));
      const sum = (pick) => { const v = done.map(pick).filter((x) => x != null); return v.length ? v.reduce((a, b) => a + b, 0) : null; };
      const people = sum((n) => counts[n.id]?.n ?? null);
      const fees = sum((n) => num(n.outcomes.rental_fee));
      const unpaid = done.filter((n) => num(n.outcomes.rental_fee) != null && !n.outcomes.rental_paid).reduce((a, n) => a + num(n.outcomes.rental_fee), 0);
      const range = dates.length > 1 ? `${dates[0]} to ${dates[dates.length - 1]}` : dates[0] || "";
      const label = dates.length > 1 ? `${ev.name || ""} (${dates.length} sessions${done.length && done.length < dates.length ? `, ${done.length} held` : ""})` : ev.name || "";
      out.push({ sort: dates[dates.length - 1] || "", row: [
        range, dates.length === 1 ? dayOf(dates[0]) : "", label, s.type, STATUS[ev.status] || ev.status || "", s.hosted,
        fmtTime(ev.start_time), fmtTime(ev.end_time), ev.location || "", s.host, s.email, s.phone, s.org,
        blank(people), people != null ? "All sessions" : "", blank(sum((n) => num(n.outcomes.first_timers))), blank(sum((n) => num(n.outcomes.emails_collected))),
        "", blank(sum((n) => num(n.outcomes.members_attended))), blank(sum((n) => num(n.outcomes.dues_collected))),
        blank(fees), fees != null ? (unpaid ? `$${unpaid} unpaid` : "Paid") : "", ...tail,
      ] });
      return;
    }

    nights.forEach((n) => {
      const o = n.outcomes || {};
      const held = isHeld(n, today);
      const head = held ? counts[n.id] : null;
      const artists = num(o.artists) ?? (n.seriesId ? null : programCounts[ev.id] || null);
      const fee = num(o.rental_fee);
      out.push({ sort: n.event_date || "", row: [
        n.event_date || "", dayOf(n.event_date), ev.name || "", s.type, nightStatus(n, today), s.hosted,
        fmtTime(ev.start_time), fmtTime(ev.end_time), ev.location || "", s.host, s.email, s.phone, s.org,
        head ? head.n : "", head ? sourceLabel(head.source) : held ? "Missing" : "",
        blank(num(o.first_timers)), blank(num(o.emails_collected)), blank(artists), blank(num(o.members_attended)), blank(num(o.dues_collected)),
        blank(fee), fee != null ? (o.rental_paid ? "Yes" : "No") : "", ...tail,
      ] });
    });
  });

  out.sort((a, b) => b.sort.localeCompare(a.sort));
  return [HEADER, ...out.map((r) => r.row)];
}
