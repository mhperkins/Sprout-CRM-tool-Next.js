// POST /api/grants/scan — staff only.
//   { mode: "watched" | "new" }  start one Finder scan in the background (Scan now fires both)
//   { action: "recheck" }        re-run the free rules after a rule edit, then score revived leads
// A scan runs after the response (after()), with its own 300s budget per mode. The page
// watches sprout_grant_scans for status.

import { after } from "next/server";
import { requireStaff } from "@/lib/staffAuth";
import { startScan, runScan, recheckRules, scoreWaiting, SCAN_MODES } from "@/lib/grantsScan";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 300;

export async function POST(req) {
  const denied = await requireStaff(req);
  if (denied) return denied;
  const body = await req.json().catch(() => ({}));
  try {
    if (body.action === "recheck") {
      const r = await recheckRules();
      if (r.revived) after(() => scoreWaiting().catch((e) => console.error("grant rescore failed:", e?.message || e)));
      return Response.json(r);
    }
    if (!SCAN_MODES.includes(body.mode)) return Response.json({ error: "Unknown scan" }, { status: 400 });
    const s = await startScan("manual", body.mode);
    if (!s.already) after(() => runScan(s.id, body.mode).catch(() => {}));
    return Response.json(s, { status: 202 });
  } catch (e) {
    return Response.json({ error: e?.message || "Scan failed to start" }, { status: 500 });
  }
}
