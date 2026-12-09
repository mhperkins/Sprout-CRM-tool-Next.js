// node scripts/grants/score.mjs <scores.json>   [{ id, score, angle, tags, checks:[{text,ok}] }]
// Scores leads waiting in the Finder (e.g. revived by a rule change).
import { db, readJson, out, fail } from "./db.mjs";
import { scoreLeads } from "../../lib/grantsImport.js";
const file = process.argv[2];
if (!file) fail("usage: score.mjs <scores.json>");
try { out({ scored: await scoreLeads(db(), readJson(file)) }); } catch (e) { fail(e?.message || String(e)); }
