// POST /api/events/export
//
// One-click export of the events list to the Google Sheet "Sprout Events (CRM export)"
// in the Team shared drive (CRM Exports folder). Signed-in staff only. Reads the CRM,
// never writes to it; the Sheet is overwritten each time. Returns { url, events, nights }.

import { svc } from "@/lib/portalDb";
import { requireStaff } from "@/lib/staffAuth";
import { buildEventsExport } from "@/lib/eventsExport";
import { writeEventsSheet } from "@/lib/eventsSheet";
import { fetchSigninNights } from "@/lib/kioskSignins";
import { todayNY } from "@/lib/booking";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

async function rows(query) {
  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return data || [];
}

export async function POST(req) {
  const denied = await requireStaff(req);
  if (denied) return denied;

  try {
    const db = svc();
    const evRows = await rows(db.from("sprout_events").select("id,name,event_date,status,data"));
    const events = evRows.map((r) => ({ ...(r.data || {}), id: r.id, name: r.name, event_date: r.event_date, status: r.status }));

    // Only the contacts linked to events (the host is picked from these).
    const ids = [...new Set(events.flatMap((e) => e.contact_ids || []))];
    const contacts = [];
    for (let i = 0; i < ids.length; i += 200) {
      const chunk = await rows(db.from("sprout_contacts").select("id,first_name,last_name,email,org_id,data").in("id", ids.slice(i, i + 200)));
      chunk.forEach((r) => contacts.push({ ...(r.data || {}), id: r.id, first_name: r.first_name, last_name: r.last_name, email: r.email, org_id: r.org_id }));
    }

    const [orgs, portals, slots, entries] = await Promise.all([
      rows(db.from("sprout_orgs").select("id,name")),
      rows(db.from("sprout_event_portals").select("event_id,token")),
      rows(db.from("sprout_booking_slots").select("event_id").eq("status", "requested")),
      rows(db.from("sprout_program_entries").select("event_id")),
    ]);
    const waiting = {};
    slots.forEach((s) => { waiting[s.event_id] = (waiting[s.event_id] || 0) + 1; });
    const programCounts = {};
    entries.forEach((e) => { programCounts[e.event_id] = (programCounts[e.event_id] || 0) + 1; });

    // Door sign-ins fill blank headcounts; a sheet read failure just leaves them blank.
    let signins = {};
    try { signins = (await fetchSigninNights()).nights || {}; } catch (e) { console.warn("events export: sign-ins unavailable:", e?.message || e); }

    const origin = new URL(req.url).origin;
    const table = buildEventsExport({ events, contacts, orgs, portals, waiting, programCounts, signins, today: todayNY(), origin });
    const { url } = await writeEventsSheet({ Events: table.events, Nights: table.nights });

    return Response.json({ url, events: table.events.length - 1, nights: table.nights.length - 1 }, { headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    console.error("events export failed:", e?.message || e);
    return Response.json({ error: "Couldn't export to Google Sheets. Try again in a minute." }, { status: 502 });
  }
}
