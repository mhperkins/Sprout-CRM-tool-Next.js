// lib/grantsData.js — browser data access for the Grants section (signed-in staff, RLS).
// Tables: sprout_grant_leads, sprout_funders, sprout_grants (openings), sprout_grant_scans,
// sprout_grant_settings. Claude's work (scans, briefs, one-sheets, drafts) runs in Claude Code
// through the /grants skill (.claude/skills/grants), never from the app; the rule re-check is
// the only server route (/api/grants/scan).

import { getSupabase } from "./supabase";
import { withDefaults } from "./grantsRules";

const sb = () => getSupabase();
const now = () => new Date().toISOString();
const rand = () => Math.random().toString(36).slice(2, 8);
const slug = (s) => String(s || "").toLowerCase().replace(/\(.*?\)/g, "").replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 40);

export async function fetchGrantsAll() {
  const [leads, funders, grants, scans, rules] = await Promise.all([
    sb().from("sprout_grant_leads").select("*").order("created_at", { ascending: false }),
    sb().from("sprout_funders").select("*").order("name"),
    sb().from("sprout_grants").select("id,data,updated_at"),
    sb().from("sprout_grant_scans").select("*").order("started_at", { ascending: false }).limit(12),
    sb().from("sprout_grant_settings").select("data").eq("id", "rules").maybeSingle(),
  ]);
  const err = [leads, funders, grants, scans, rules].find((r) => r.error)?.error;
  if (err) return { error: err.message };
  return {
    error: null,
    leads: leads.data || [],
    funders: funders.data || [],
    grants: (grants.data || []).map((r) => ({ ...r.data, id: r.id })),
    scans: scans.data || [],
    rules: withDefaults(rules.data?.data),
  };
}

export async function fetchScans() {
  const { data, error } = await sb().from("sprout_grant_scans").select("*").order("started_at", { ascending: false }).limit(12);
  return error ? [] : data || [];
}

export async function updateLead(id, patch) {
  const { error } = await sb().from("sprout_grant_leads").update(patch).eq("id", id);
  return { error: error?.message || null };
}

export async function saveFunder(f) {
  // Claude Code writes the research brief straight to the row; never save an older copy over it.
  const { data: cur } = await sb().from("sprout_funders").select("data").eq("id", f.id).maybeSingle();
  const data = { ...(f.data || {}) };
  if (cur?.data?.brief_at && (!data.brief_at || cur.data.brief_at > data.brief_at)) {
    data.brief = cur.data.brief;
    data.brief_at = cur.data.brief_at;
  }
  const row = { id: f.id, name: f.name, watched: Boolean(f.watched), org_id: f.org_id || null, data, updated_at: now() };
  const { error } = await sb().from("sprout_funders").upsert(row);
  return { error: error?.message || null };
}

export async function createFunder(name, website = "") {
  const f = { id: `fnd_${slug(name)}_${rand()}`, name: name.trim(), watched: true, data: website ? { website } : {} };
  const { error } = await sb().from("sprout_funders").insert({ ...f, updated_at: now() });
  return error ? { error: error.message.includes("duplicate") ? "That funder is already listed" : error.message } : { funder: f, error: null };
}

/** One grant, fresh from the database (Workspace Reload, and the save conflict check). */
export async function fetchGrant(id) {
  const { data, error } = await sb().from("sprout_grants").select("id,data").eq("id", id).maybeSingle();
  if (error) return { error: error.message };
  if (!data) return { error: "Grant not found" };
  return { grant: { ...data.data, id: data.id }, error: null };
}

export async function saveGrant(g) {
  const data = { ...g, updatedAt: now() };
  const { error } = await sb().from("sprout_grants").upsert({ id: g.id, data, updated_at: now() });
  return { error: error?.message || null, grant: data };
}

/** Track a lead: create the opening in Pipeline, mark the lead tracked. */
export async function trackLead(lead, funder) {
  const d = lead.data || {};
  const g = {
    id: `grt_${slug(lead.funder_name)}_${rand()}`,
    funder: funder?.name || lead.funder_name,
    funder_id: lead.funder_id || funder?.id || null,
    grantName: lead.title,
    amount: d.amount_max || null,
    amount_text: d.amount_text || "",
    deadline: d.deadline || null,
    rolling: Boolean(d.rolling),
    applicationUrl: lead.url || "",
    status: "not_started",
    stage: "intake",
    lead_id: lead.id,
    fit_score: lead.score,
    framingNotes: d.angle || "",
    notes: d.notes || "",
    questions: [],
    tasks: [],
    createdAt: now(),
  };
  const { error } = await saveGrant(g);
  if (error) return { error };
  const r = await updateLead(lead.id, { status: "tracked", decided_at: now(), data: { ...d, grant_id: g.id } });
  return { error: r.error, grant: g };
}

export async function saveRules(rules) {
  const { error } = await sb().from("sprout_grant_settings").upsert({ id: "rules", data: rules, updated_at: now() });
  return { error: error?.message || null };
}

async function token() {
  const { data } = await sb().auth.getSession();
  return data?.session?.access_token || "";
}

export async function grantsApi(path, body) {
  try {
    const r = await fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${await token()}` },
      body: JSON.stringify(body),
      cache: "no-store",
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) return { error: j.error || `Request failed (${r.status})` };
    return { ...j, error: null };
  } catch (e) {
    return { error: e?.message || "Request failed" };
  }
}
