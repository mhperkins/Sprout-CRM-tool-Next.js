// scripts/comms/context.mjs — what the /comms skill needs before it writes.
//   node --no-warnings scripts/comms/context.mjs polish <newsletter id> <field id>
//   node --no-warnings scripts/comms/context.mjs rewrite <outreach message id>
// Field ids match the editor: "intro", or "upcoming.0.note" for a field inside a repeat item.
import { db, out, fail } from "../grants/db.mjs";

const [mode, id, field] = process.argv.slice(2);
const sb = db();

const todayET = () => new Date().toLocaleDateString("en-CA", { timeZone: "America/New_York" });

async function upcomingEvents() {
  const { data } = await sb.from("sprout_events").select("name,event_date,status,data")
    .gte("event_date", todayET()).not("status", "in", "(completed,cancelled)").order("event_date").limit(6);
  return (data || []).map((e) => ({ name: e.name, date: e.event_date, location: e.data?.location || "" }));
}

function fieldValue(fv, fid) {
  const parts = fid.split(".");
  if (parts.length === 1) return fv?.[fid];
  const [sec, idx, k] = parts;
  return fv?.[sec]?.[Number(idx)]?.[k];
}

if (mode === "polish") {
  if (!id || !field) fail("usage: polish <newsletter id> <field id>");
  const { data, error } = await sb.from("sprout_newsletters").select("id,subject,data").eq("id", id).maybeSingle();
  if (error) fail(error.message);
  if (!data) fail(`No newsletter ${id}. Max may need to Save draft first.`);
  const fv = data.data?.field_values || {};
  out({
    newsletter: id, subject: data.subject, month: data.data?.month, template: data.data?.template,
    field, text: fieldValue(fv, field) ?? null,
    earlier_versions: data.data?.polish?.[field]?.versions || [],
    other_fields: Object.fromEntries(Object.entries(fv).filter(([k, v]) => typeof v === "string" && v.trim() && k !== field).slice(0, 12)),
    upcoming_events: await upcomingEvents(),
  });
} else if (mode === "rewrite") {
  if (!id) fail("usage: rewrite <outreach message id>");
  const { data, error } = await sb.from("sprout_outreach_messages").select("*").eq("id", id).maybeSingle();
  if (error) fail(error.message);
  if (!data) fail(`No outreach message ${id}.`);
  out({ message: data.id, name: data.name, body: data.body, updated_at: data.updated_at, upcoming_events: await upcomingEvents() });
} else {
  fail("usage: context.mjs polish <newsletter id> <field id> | rewrite <message id>");
}
