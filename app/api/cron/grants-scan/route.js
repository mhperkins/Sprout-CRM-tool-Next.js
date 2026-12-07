// POST /api/cron/grants-scan — the weekly Finder scan. pg_cron calls it twice on Monday
// morning before the 9am email: body { mode: "watched" } then { mode: "new" }.
// Same auth as /api/cron/summaries: the Vault secret as a Bearer token, checked against the
// sha256 in sprout_cron_keys. The scan runs after the response, so pg_net never waits on it.

import { after } from "next/server";
import { createHash, timingSafeEqual } from "crypto";
import { svc } from "@/lib/portalDb";
import { startScan, runScan, SCAN_MODES } from "@/lib/grantsScan";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 300;

async function authorized(req) {
  const tok = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  if (!tok) return false;
  const { data } = await svc().from("sprout_cron_keys").select("key_hash").eq("name", "summaries").maybeSingle();
  if (!data?.key_hash) return false;
  const a = Buffer.from(createHash("sha256").update(tok).digest("hex"));
  const b = Buffer.from(data.key_hash);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(req) {
  if (!(await authorized(req))) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  if (!SCAN_MODES.includes(body.mode)) return Response.json({ error: "Unknown scan" }, { status: 400 });
  try {
    const s = await startScan("weekly", body.mode);
    if (!s.already) after(() => runScan(s.id, body.mode).catch(() => {}));
    return Response.json(s, { status: 202 });
  } catch (e) {
    return Response.json({ error: e?.message || "Scan failed to start" }, { status: 500 });
  }
}
