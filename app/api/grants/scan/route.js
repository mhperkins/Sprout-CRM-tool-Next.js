// POST /api/grants/scan — staff only.
//   { action: "recheck" }  re-run the free rules after a rule edit (no Claude, no cost)
// Scans and scoring run in Claude Code (/grants skill), not here: the app makes no Anthropic
// API calls for Grants. Revived leads wait in the Finder until /grants score scores them.

import { requireStaff } from "@/lib/staffAuth";
import { svc } from "@/lib/portalDb";
import { recheckRules } from "@/lib/grantsImport";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req) {
  const denied = await requireStaff(req);
  if (denied) return denied;
  const body = await req.json().catch(() => ({}));
  if (body.action !== "recheck") return Response.json({ error: "Scans run in Claude Code now: /grants scan" }, { status: 400 });
  try {
    return Response.json(await recheckRules(svc()));
  } catch (e) {
    return Response.json({ error: e?.message || "Re-check failed" }, { status: 500 });
  }
}
