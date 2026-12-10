// scripts/comms/save.mjs — save /comms output into the CRM.
//   node --no-warnings scripts/comms/save.mjs <file.json>
// File shapes:
//   { "polish": { "newsletter": "nl_…", "field": "intro", "versions": ["…", "…"] } }
//     → appended to data.polish[field].versions; the editor's Load button shows them.
//       Never touches the field itself: Max picks a version with "Use this".
//   { "rewrite": { "message": "omsg_…", "body": "…", "expect": "<body you read>" } }
//     → replaces the message body. Refuses if the body changed since you read it.
import { db, readJson, out, fail } from "../grants/db.mjs";

const file = process.argv[2];
if (!file) fail("usage: save.mjs <file.json>");
const input = readJson(file);
const sb = db();
const dash = /[\u2014\u2013]|--/;

if (input.polish) {
  const { newsletter, field, versions } = input.polish;
  if (!newsletter || !field || !Array.isArray(versions) || !versions.length) fail("polish needs newsletter, field and versions[]");
  const bad = versions.find((v) => dash.test(v));
  if (bad) fail("A version has an em or en dash: " + bad);
  const { data, error } = await sb.from("sprout_newsletters").select("data").eq("id", newsletter).maybeSingle();
  if (error) fail(error.message);
  if (!data) fail(`No newsletter ${newsletter}`);
  const polish = { ...(data.data?.polish || {}) };
  const prev = polish[field]?.versions || [];
  polish[field] = { versions: [...prev, ...versions.map((v) => String(v).trim())], at: new Date().toISOString() };
  // Only the polish key changes; the field values stay exactly as Max saved them.
  const { error: upErr } = await sb.from("sprout_newsletters").update({ data: { ...data.data, polish } }).eq("id", newsletter);
  if (upErr) fail(upErr.message);
  out({ saved: "polish", newsletter, field, versions: polish[field].versions.length });
} else if (input.rewrite) {
  const { message, body, expect } = input.rewrite;
  if (!message || !body?.trim()) fail("rewrite needs message and body");
  if (dash.test(body)) fail("The rewrite has an em or en dash. Restructure it.");
  const { data, error } = await sb.from("sprout_outreach_messages").select("body").eq("id", message).maybeSingle();
  if (error) fail(error.message);
  if (!data) fail(`No outreach message ${message}`);
  if (typeof expect === "string" && data.body !== expect) fail("The message changed since you read it. Re-run context and rewrite again.");
  const { error: upErr } = await sb.from("sprout_outreach_messages")
    .update({ body: body.trim(), updated_at: new Date().toISOString() }).eq("id", message);
  if (upErr) fail(upErr.message);
  out({ saved: "rewrite", message, previous_body: data.body });
} else {
  fail('file needs a "polish" or "rewrite" key');
}
