// node scripts/grants/import.mjs <openings.json> [--dry-run] [--mode watched|new|both]
// Runs the Finder pipeline (clean → dedupe → rules → link check → save) on what Claude Code found.
import { db, readJson, out, fail } from "./db.mjs";
import { importCandidates } from "../../lib/grantsImport.js";

const args = process.argv.slice(2);
const file = args.find((a) => !a.startsWith("--") && args[args.indexOf(a) - 1] !== "--mode");
const dryRun = args.includes("--dry-run");
const mode = args.includes("--mode") ? args[args.indexOf("--mode") + 1] : "both";
if (!file) fail("usage: import.mjs <openings.json> [--dry-run] [--mode watched|new|both]");
try {
  const r = await importCandidates(db(), readJson(file), { mode, dryRun });
  out({
    dryRun,
    scanId: r.scanId,
    counts: r.counts,
    already_known: r.skipped,
    new_funders: r.newFunders,
    leads: r.rows.map((l) => ({ status: l.status, score: l.score, funder: l.funder_name, title: l.title, deadline: l.data.deadline, reason: l.reason, link: l.data.link?.note || (l.data.link?.ok ? "ok" : "") })),
  });
} catch (e) { fail(e?.message || String(e)); }
