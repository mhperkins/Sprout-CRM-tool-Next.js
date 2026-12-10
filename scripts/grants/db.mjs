// scripts/grants/db.mjs — service-role Supabase client for the /grants skill scripts.
// Reads .env.local from the repo root. Never prints the key.
import { readFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";
import { createClient } from "@supabase/supabase-js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

function env() {
  const out = {};
  for (const line of readFileSync(join(root, ".env.local"), "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m) out[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
  return out;
}

export function db() {
  const e = env();
  const url = e.NEXT_PUBLIC_SUPABASE_URL, key = e.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY missing from .env.local");
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}

export const readJson = (p) => JSON.parse(readFileSync(p, "utf8").replace(/^\uFEFF/, ""));
export const out = (x) => process.stdout.write(JSON.stringify(x, null, 2) + "\n");
export function fail(msg) { process.stderr.write("Error: " + msg + "\n"); process.exit(1); }
