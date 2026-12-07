// lib/grantNumbers.js — browser. The same numbers as Grant Metrics → Copy numbers, for the
// Grants workspace ("Insert Grant Metrics numbers" and Claude's context). Mirrors the data
// assembly in components/GrantMetrics.jsx, over one range (default: since the first event).

import { fetchProgramEntryEventIds, fetchShowcaseApplications, fetchKioskSignins, fetchStripeMemberInvoices, fetchSurveyInvites, fetchGivebutterDonations } from "./services";
import { surveyHeadcounts, isTestInvite } from "./surveyForm";
import { withStripeInvoices } from "./memberBilling";
import { computeGrantMetrics, metricsToText } from "./grantMetrics";
import { todayNY } from "./grantsRules";

export async function grantNumbersText({ events = [], contacts = [], orgs = [], profile = {}, from } = {}) {
  const today = todayNY();
  const first = events.map((e) => e.event_date).filter(Boolean).sort()[0] || today.slice(0, 4) + "-01-01";
  const start = from || first;
  const [ids, apps, kiosk, stripe, gb, invitesAll] = await Promise.all([
    fetchProgramEntryEventIds(), fetchShowcaseApplications(), fetchKioskSignins(),
    fetchStripeMemberInvoices(), fetchGivebutterDonations(), fetchSurveyInvites(),
  ]);
  const invites = (invitesAll || []).filter((x) => !isTestInvite(x));
  const c = withStripeInvoices(contacts, stripe?.invoices || []);
  const o = withStripeInvoices(orgs, c.unmatched);
  const evById = new Map(events.map((e) => [e.id, e]));
  const quotes = [];
  invites.filter((i) => i.replied_at).forEach((inv) => (inv.questions || []).filter((q) => q.type === "testimonial").forEach((q) => {
    const t = inv.answers?.[q.id];
    if (!t?.text || !["name", "anon"].includes(t.share)) return;
    const evs = (inv.event_ids || []).map((id) => evById.get(id)).filter(Boolean).sort((a, b) => b.event_date.localeCompare(a.event_date));
    quotes.push({ text: t.text, event: t.share === "name" ? (t.credit || inv.name) : "Anonymous", date: evs[0]?.event_date || inv.replied_at.slice(0, 10), survey: true });
  }));
  const m = computeGrantMetrics({
    events, contacts: c.records, orgs: o.records, programEventIds: ids || [], applications: apps || [],
    signins: kiosk?.nights || {}, surveyCounts: surveyHeadcounts(invites), surveyQuotes: quotes,
    donations: gb?.donations || [], from: start, to: today, today, includePartners: true,
  });
  return metricsToText(m, profile?.legalName || "Sprout Society");
}
