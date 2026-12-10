// node scripts/grants/save.mjs <write.json>
// Writes Claude Code's work back to the CRM. One object or an array of them:
//   { "grant": "grt_…", "strategy": "text" }                 strategy one-sheet (unsigned)
//   { "grant": "grt_…", "question": "<qid>", "draft": "…" }   an answer; the old text becomes a version
//   { "funder": "fnd_…", "brief": "text" }                     funder research brief
// Re-reads each record right before writing so nothing else on it changes.
import { db, readJson, out, fail } from "./db.mjs";

const now = () => new Date().toISOString();
const file = process.argv[2];
if (!file) fail("usage: save.mjs <write.json>");
const c = db();
const items = [].concat(readJson(file));
const done = [];
try {
  for (const it of items) {
    if (it.funder) {
      if (typeof it.brief !== "string" || !it.brief.trim()) fail("brief text missing for " + it.funder);
      const { data: f } = await c.from("sprout_funders").select("id,data").eq("id", it.funder).maybeSingle();
      if (!f) fail("no funder " + it.funder);
      const { error } = await c.from("sprout_funders").update({ data: { ...(f.data || {}), brief: it.brief.trim(), brief_at: now() }, updated_at: now() }).eq("id", f.id);
      if (error) fail(error.message);
      done.push(`brief → ${f.id}`);
      continue;
    }
    if (!it.grant) fail("each item needs grant or funder");
    const { data: row } = await c.from("sprout_grants").select("id,data").eq("id", it.grant).maybeSingle();
    if (!row) fail("no grant " + it.grant);
    const g = { ...row.data };
    if (typeof it.strategy === "string") {
      g.strategy = { text: it.strategy.trim(), signed_off: false, at: now() };
      if (!g.stage || g.stage === "intake") g.stage = "strategy";
      done.push(`strategy → ${row.id}`);
    }
    if (it.question) {
      if (typeof it.draft !== "string" || !it.draft.trim()) fail("draft text missing for question " + it.question);
      const qs = g.questions || [];
      const q = qs.find((x) => x.id === it.question);
      if (!q) fail(`grant ${row.id} has no question ${it.question}`);
      const versions = q.draft ? [...(q.versions || []), { at: now(), text: q.draft }] : q.versions || [];
      g.questions = qs.map((x) => (x.id === q.id ? { ...x, draft: it.draft.trim(), versions } : x));
      if (g.stage === "intake" || g.stage === "strategy") g.stage = "draft";
      const lim = q.charLimit ? ` (${it.draft.trim().length}/${q.charLimit} chars)` : "";
      done.push(`draft → ${row.id} / ${q.id}${lim}`);
    }
    g.updatedAt = now();
    const { error } = await c.from("sprout_grants").update({ data: g, updated_at: now() }).eq("id", row.id);
    if (error) fail(error.message);
  }
  out({ saved: done });
} catch (e) { fail(e?.message || String(e)); }
