// lib/services.js — The Brain
// All Supabase queries live here. CRMManager.jsx calls these functions
// instead of talking to Supabase directly.

import { getSupabase } from "./supabase";
import { DEFAULT_SURVEYS, sanitizeSurvey } from "./surveyForm";
import { validateContact, validateOrg, validateEvent, validateNewsletter } from "./schemas";

/* ─── Newsletter image upload ────────────────────────────────────────────────── */
// Uploads to the public `newsletter-images` Supabase Storage bucket and returns the
// public URL (usable directly in an email). The app has no auth, so the bucket allows
// anon inserts (see migration newsletter_images_storage_bucket).
export async function uploadNewsletterImage(file) {
  const sb = getSupabase();
  const ext = (file.name?.split(".").pop() || "png").toLowerCase().replace(/[^a-z0-9]/g, "");
  const rand = Math.random().toString(36).slice(2, 8);
  const path = `nl/${Date.now()}_${rand}.${ext}`;
  const { error } = await sb.storage
    .from("newsletter-images")
    .upload(path, file, { cacheControl: "31536000", upsert: false, contentType: file.type || undefined });
  if (error) throw new Error(error.message || "upload failed");
  const { data } = sb.storage.from("newsletter-images").getPublicUrl(path);
  return data.publicUrl;
}

/* ─── Event media upload ─────────────────────────────────────────────────────── */
// Uploads a flyer/photo/short video into the public `event-media` bucket, namespaced
// per event, and returns the metadata the event's media[] list stores. Large files are
// rejected client-side: long video belongs in Drive as a link, not in the bucket.
export const EVENT_MEDIA_MAX_BYTES = 25 * 1024 * 1024; // 25MB

export async function uploadEventMedia(eventId, file) {
  if (file.size > EVENT_MEDIA_MAX_BYTES) {
    throw new Error(
      `${file.name} is ${(file.size / 1048576).toFixed(1)}MB. Files over 25MB should be added as a link instead.`
    );
  }
  const sb = getSupabase();
  const ext = (file.name?.split(".").pop() || "bin").toLowerCase().replace(/[^a-z0-9]/g, "");
  const rand = Math.random().toString(36).slice(2, 8);
  const path = `${eventId}/${Date.now()}_${rand}.${ext}`;
  const { error } = await sb.storage
    .from("event-media")
    .upload(path, file, { cacheControl: "31536000", upsert: false, contentType: file.type || undefined });
  if (error) throw new Error(error.message || "upload failed");
  const { data } = sb.storage.from("event-media").getPublicUrl(path);
  return {
    url:  data.publicUrl,
    name: file.name || "file",
    mime: file.type || "",
    size: file.size ?? null,
  };
}

// Best-effort removal of an uploaded asset's underlying object. The event record is the
// source of truth, so a storage failure here must not block removing it from the list.
export async function deleteEventMedia(url) {
  try {
    const sb = getSupabase();
    const marker = "/event-media/";
    const i = url.indexOf(marker);
    if (i === -1) return;
    const path = decodeURIComponent(url.slice(i + marker.length).split("?")[0]);
    await sb.storage.from("event-media").remove([path]);
  } catch (e) {
    console.warn("event media delete failed (record still updated):", e?.message || e);
  }
}

/* ─── Auth ───────────────────────────────────────────────────────────────────── */
// Sign the current user out. AuthGate's onAuthStateChange listener catches this
// and drops back to the login screen.
export async function signOut() {
  const sb = getSupabase();
  await sb.auth.signOut();
}

/* ─── Default Profile ────────────────────────────────────────────────────────── */

export const DEFAULT_PROFILE = {
  legalName:"Sprout Society Inc.", ein:"83-1298420", address:"449 Troutman St, Brooklyn NY 11237",
  website:"sproutsociety.org", founded:"2019", annualBudget:"", numStaff:"", numVolunteers:"",
  mission:"Building community and peer connection for mental wellness; combating the loneliness epidemic.",
  programs:"Free community space; peer support resources; fundraising support; online portal for community builders.",
  population:"Adults experiencing loneliness/isolation/depression; young adults 19–35; Brooklyn/NYC residents.",
  serviceArea:"Brooklyn, NY / New York City",
  igHandle:"@sproutsocietyorg", igUrl:"https://www.instagram.com/sproutsocietyorg/",
  newsletterPlatform:"", newsletterAudience:"",
  contactName:"", contactTitle:"", contactEmail:"", contactPhone:"",
};

/* ─── Merge Helpers ──────────────────────────────────────────────────────────── */

const mergeContact = (row) => ({
  ...row.data,
  id:                  row.id,
  org_id:              row.org_id,
  // Affiliations: prefer the org_ids list from the blob; migrate legacy single org_id when absent.
  org_ids:             (Array.isArray(row.data?.org_ids) && row.data.org_ids.length)
                         ? row.data.org_ids
                         : (row.org_id ? [row.org_id] : []),
  record_type:         row.record_type,
  first_name:          row.first_name,
  last_name:           row.last_name,
  email:               row.email,
  relationship_status: row.relationship_status,
  next_action_date:    row.next_action_date || null,
  createdAt:           row.created_at,
});

const mergeOrg = (row) => ({
  ...row.data,
  id:                  row.id,
  name:                row.name,
  category:            row.category,
  relationship_status: row.relationship_status,
  next_action_date:    row.next_action_date || null,
  createdAt:           row.created_at,
});

/* ─── Read: Contacts ─────────────────────────────────────────────────────────── */

export async function fetchContacts() {
  const supabase = getSupabase();
  // Supabase/PostgREST caps a single select at 1,000 rows — page through so the
  // full contact list loads (the email-list import pushed this well past 1,000).
  const cols = "id,data,org_id,record_type,first_name,last_name,email,relationship_status,next_action_date,created_at,updated_at";
  const PAGE = 1000;
  const all = [];
  for (let from = 0; ; from += PAGE) {
    const { data: rows, error } = await supabase
      .from("sprout_contacts")
      .select(cols)
      .order("id", { ascending: true })
      .range(from, from + PAGE - 1);
    if (error && error.code !== "PGRST116") {
      return { data: [], error: error.message };
    }
    if (!rows || rows.length === 0) break;
    all.push(...rows);
    if (rows.length < PAGE) break;
  }
  return { data: all.map(mergeContact), error: null };
}

/* ─── Read: Orgs ─────────────────────────────────────────────────────────────── */

export async function fetchOrgs() {
  const supabase = getSupabase();
  const { data: rows, error } = await supabase
    .from("sprout_orgs")
    .select("id,data,name,category,relationship_status,next_action_date,created_at,updated_at");

  if (error && error.code !== "PGRST116") {
    return { data: [], error: error.message };
  }
  return { data: (rows ?? []).map(mergeOrg), error: null };
}

/* ─── Read: Profile ──────────────────────────────────────────────────────────── */

/**
 * Fetch the single org profile row.
 * Uses .maybeSingle() — returns null (not 406) when no row exists.
 * Falls back to defaultProfile so the UI always has a safe initial state.
 */
export async function fetchProfile() {
  const supabase = getSupabase();
  const { data: row, error } = await supabase
    .from("sprout_profile")
    .select("id,data")
    .eq("id", "profile")
    .maybeSingle();

  if (error) {
    console.error("fetchProfile:", error);
    return { data: DEFAULT_PROFILE, error: error.message };
  }
  return { data: row?.data ?? DEFAULT_PROFILE, error: null };
}

/* ─── Write: Contacts ────────────────────────────────────────────────────────── */

/**
 * Upsert all contacts. Validates each record with Zod before writing.
 * Invalid records are logged and skipped — they do NOT block valid ones.
 * Returns { error: string | null }
 */
export async function saveContacts(contacts) {
  const rows = [];
  for (const c of contacts) {
    const withId = (!c.id || c.id.startsWith("ind_")) ? c : { ...c, id: `ind_${c.id}` };
    // Normalize affiliations: org_ids is the source of truth; org_id column mirrors the first.
    const orgIds = (Array.isArray(withId.org_ids) && withId.org_ids.length)
      ? withId.org_ids
      : (withId.org_id ? [withId.org_id] : []);
    const normalized = { ...withId, org_ids: orgIds, org_id: orgIds[0] || null };
    const { data, error } = validateContact(normalized);
    if (error) { console.warn("saveContacts — invalid record skipped:", normalized.id, error); continue; }
rows.push({
      id:                  data.id,
      org_id:              data.org_id || null,
      record_type:         data.record_type,
      first_name:          data.first_name,
      last_name:           data.last_name,
      email:               data.email || null,
      relationship_status: data.relationship_status,
      next_action_date:    ((data.next_actions??[]).filter(a=>!a.completed&&a.date).sort((a,b)=>a.date.localeCompare(b.date))[0]?.date || data.next_action_date || null),
      updated_at:          new Date().toISOString(),
      data:                { ...c, ...data },
    });
  }
  if (!rows.length) return { error: null };
  const supabase = getSupabase();
  const { error } = await supabase
    .from("sprout_contacts")
    .upsert(rows, { onConflict: "id" });
  return { error: error?.message ?? null };
}

/* ─── Write: Orgs ────────────────────────────────────────────────────────────── */

/**
 * Upsert all orgs. Validates each record with Zod before writing.
 * Returns { error: string | null }
 */
export async function saveOrgs(orgs) {
  const rows = [];
  for (const o of orgs) {
    const normalized = (!o.id || o.id.startsWith("org_")) ? o : { ...o, id: `org_${o.id}` };
    const { data, error } = validateOrg(normalized);
    if (error) { console.warn("saveOrgs — invalid record skipped:", normalized.id, error); continue; }
    rows.push({
      id:                  data.id,
      name:                data.name,
      category:            data.category,
      relationship_status: data.relationship_status,
      next_action_date:    data.next_action_date || null,
      updated_at:          new Date().toISOString(),
      data:                { ...o, ...data },
    });
  }
  if (!rows.length) return { error: null };
  const supabase = getSupabase();
  const { error } = await supabase
    .from("sprout_orgs")
    .upsert(rows, { onConflict: "id" });
  return { error: error?.message ?? null };
}

/* ─── Write: Profile ─────────────────────────────────────────────────────────── */

/**
 * Upsert the single profile row.
 * Returns { error: string | null }
 */
export async function saveProfile(profile) {
  const supabase = getSupabase();
  const { error } = await supabase
    .from("sprout_profile")
    .upsert({ id: "profile", data: profile, updated_at: new Date().toISOString() }, { onConflict: "id" });
  return { error: error?.message ?? null };
}

/* ─── Delete: Contact ────────────────────────────────────────────────────────── */

/**
 * Hard-delete a single contact by ID.
 * Returns { error: string | null }
 */
export async function deleteContactById(id) {
  const supabase = getSupabase();
  const { error } = await supabase
    .from("sprout_contacts")
    .delete()
    .eq("id", id);
  return { error: error?.message ?? null };
}

/* ─── Delete: Org ────────────────────────────────────────────────────────────── */

/**
 * Hard-delete a single org by ID.
 * Returns { error: string | null }
 */
export async function deleteOrgById(id) {
  const supabase = getSupabase();
  const { error } = await supabase
    .from("sprout_orgs")
    .delete()
    .eq("id", id);
  return { error: error?.message ?? null };
}

/* ─── Merge Helper: Events ───────────────────────────────────────────────────── */

const mergeEvent = (row) => ({
  ...row.data,
  id:         row.id,
  name:       row.name,
  event_date: row.event_date,
  status:     row.status,
  createdAt:  row.created_at,
});

/* ─── Read: Events ───────────────────────────────────────────────────────────── */

export async function fetchEvents() {
  const supabase = getSupabase();
  const { data: rows, error } = await supabase
    .from("sprout_events")
    .select("id,data,name,event_date,status,created_at,updated_at");

  if (error && error.code !== "PGRST116") {
    return { data: [], error: error.message };
  }
  return { data: (rows ?? []).map(mergeEvent), error: null };
}

/* ─── Write: Events ──────────────────────────────────────────────────────────── */

/**
 * Upsert all events. Validates each record with Zod before writing.
 * Invalid records are logged and skipped.
 * Returns { error: string | null }
 */
export async function saveEvents(events) {
  const rows = [];
  for (const e of events) {
    const normalized = (!e.id || e.id.startsWith("evt_")) ? e : { ...e, id: `evt_${e.id}` };
    const { data, error } = validateEvent(normalized);
    if (error) { console.warn("saveEvents — invalid record skipped:", normalized.id, error); continue; }
    rows.push({
      id:         data.id,
      name:       data.name,
      event_date: data.event_date || null,
      status:     data.status,
      updated_at: new Date().toISOString(),
      data:       { ...e, ...data },
    });
  }
  if (!rows.length) return { error: null };
  const supabase = getSupabase();
  const { error } = await supabase
    .from("sprout_events")
    .upsert(rows, { onConflict: "id" });
  return { error: error?.message ?? null };
}

/* ─── Delete: Event ──────────────────────────────────────────────────────────── */

/**
 * Hard-delete a single event by ID.
 * Returns { error: string | null }
 */
export async function deleteEventById(id) {
  const supabase = getSupabase();
  const { error } = await supabase
    .from("sprout_events")
    .delete()
    .eq("id", id);
  return { error: error?.message ?? null };
}

/* ─── Merge Helper: Newsletters ──────────────────────────────────────────────── */

const mergeNewsletter = (row) => ({
  ...row.data,
  id:        row.id,
  subject:   row.subject,
  status:    row.status,
  send_date: row.send_date || null,
  createdAt: row.created_at,
});

/* ─── Read: Newsletters ──────────────────────────────────────────────────────── */

/**
 * Fetch all newsletters. Returns [] (not an error) when the table doesn't exist
 * yet — the sprout_newsletters table must be created in Supabase before saves
 * persist. See docs/CRM-db-schema.md for the DDL.
 */
export async function fetchNewsletters() {
  const supabase = getSupabase();
  const { data: rows, error } = await supabase
    .from("sprout_newsletters")
    .select("id,data,subject,status,send_date,created_at,updated_at");

  if (error) {
    // 42P01 = undefined_table, PGRST205 = PostgREST schema-cache miss.
    if (error.code === "42P01" || error.code === "PGRST205" || error.code === "PGRST116") {
      console.warn("fetchNewsletters: table not found — returning empty list.");
      return { data: [], error: null };
    }
    return { data: [], error: error.message };
  }
  return { data: (rows ?? []).map(mergeNewsletter), error: null };
}

/* ─── Write: Newsletters ─────────────────────────────────────────────────────── */

// Build a clean DB row from one newsletter record. Strips internal editor flags
// so they never persist into the JSONB blob. Returns { row, error }.
function newsletterRow(n) {
  const normalized = (!n.id || n.id.startsWith("nl_")) ? n : { ...n, id: `nl_${n.id}` };
  const { data, error } = validateNewsletter(normalized);
  if (error) return { row: null, error };
  const { _isNew, _wasNew, ...cleanData } = { ...normalized, ...data };
  return {
    row: {
      id:         data.id,
      subject:    data.subject || null,
      status:     data.status,
      send_date:  data.send_date || null,
      updated_at: new Date().toISOString(),
      data:       cleanData,
    },
    error: null,
  };
}

/**
 * Upsert a SINGLE newsletter. Validates with Zod; a validation failure is
 * returned as an error (never a silent skip), so the UI can surface it rather
 * than reporting a false "Saved ✓". Returns { error: string | null }.
 */
export async function saveNewsletter(n) {
  const { row, error } = newsletterRow(n);
  if (error) {
    console.warn("saveNewsletter — validation failed:", n?.id, error);
    return { error: "Record failed validation (see console)" };
  }
  const supabase = getSupabase();
  // Claude Code writes Polish versions into data.polish (see /comms). The editor never holds
  // them, so carry the stored ones across this save instead of wiping them.
  const { data: cur } = await supabase.from("sprout_newsletters").select("data").eq("id", row.id).maybeSingle();
  if (cur?.data?.polish) row.data = { ...row.data, polish: cur.data.polish };
  const { error: upErr } = await supabase
    .from("sprout_newsletters")
    .upsert([row], { onConflict: "id" });
  return { error: upErr?.message ?? null };
}

/** Claude Code's Polish versions for one field of a saved newsletter (written by /comms polish). */
export async function fetchNewsletterPolish(id, fieldId) {
  const { data, error } = await getSupabase().from("sprout_newsletters").select("data").eq("id", id).maybeSingle();
  if (error) return { versions: [], error: error.message };
  return { versions: data?.data?.polish?.[fieldId]?.versions || [], error: null };
}

/**
 * Upsert many newsletters at once (bulk). Invalid records are logged and skipped.
 * Prefer saveNewsletter() for single-record saves so failures surface to the user.
 * Returns { error: string | null }
 */
export async function saveNewsletters(newsletters) {
  const rows = [];
  for (const n of newsletters) {
    const { row, error } = newsletterRow(n);
    if (error) { console.warn("saveNewsletters — invalid record skipped:", n?.id, error); continue; }
    rows.push(row);
  }
  if (!rows.length) return { error: null };
  const supabase = getSupabase();
  const { error } = await supabase
    .from("sprout_newsletters")
    .upsert(rows, { onConflict: "id" });
  return { error: error?.message ?? null };
}

/* ─── Delete: Newsletter ─────────────────────────────────────────────────────── */

/**
 * Hard-delete a single newsletter by ID.
 * Returns { error: string | null }
 */
export async function deleteNewsletterById(id) {
  const supabase = getSupabase();
  const { error } = await supabase
    .from("sprout_newsletters")
    .delete()
    .eq("id", id);
  return { error: error?.message ?? null };
}

/* ─── Event portals ──────────────────────────────────────────────────────────── */
// The client-facing intake record for an event (see lib/eventPortal.js for the
// field spec). Clients reach it through a secret token and the API's service-role
// key; these functions are the LOGGED-IN staff side, reading the table directly
// like every other sprout_* table.

const mergePortalRow = (row) => ({
  id:           row.id,
  event_id:     row.event_id,
  token:        row.token,
  status:       row.status,
  submitted_at: row.submitted_at,
  data:         row.data || {},
  createdAt:    row.created_at,
  updatedAt:    row.updated_at,
});

/**
 * All portals, keyed by event_id so an event page can look its own up in O(1).
 * Returns {} when the table does not exist yet, matching fetchNewsletters.
 */
export async function fetchEventPortals() {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from("sprout_event_portals")
    .select("id,event_id,token,status,submitted_at,data,created_at,updated_at");

  if (error) {
    if (error.code === "42P01" || error.code === "PGRST205" || error.code === "PGRST116") {
      console.warn("fetchEventPortals: table not found — returning none.");
      return { data: {}, error: null };
    }
    return { data: {}, error: error.message };
  }
  const byEvent = {};
  (data ?? []).forEach((r) => { byEvent[r.event_id] = mergePortalRow(r); });
  return { data: byEvent, error: null };
}

// 128 bits, url-safe — same strength as the server's newToken(). Browser crypto,
// so this works from the CRM without a round trip.
function browserToken() {
  const bytes = new Uint8Array(16);
  (globalThis.crypto || window.crypto).getRandomValues(bytes);
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

/**
 * Create a portal for an event that does not have one (an event Max added by hand,
 * rather than one that came in through the public request form). Seeds the portal
 * with whatever the event already knows so the client is not retyping it.
 * Returns { data: portal | null, error }.
 */
export async function createEventPortal(event, crmSeed = {}) {
  const supabase = getSupabase();
  // crmSeed = organizer/org answers from portalSeedFromCRM, so the staff panel shows
  // them the moment the link is created (the portal GET also backfills blanks).
  const seed = { ...crmSeed };
  if (event?.name)       seed.event_name = event.name;
  if (event?.event_date) seed.event_date = event.event_date;
  if (event?.start_time) seed.start_time = event.start_time;
  if (event?.end_time)   seed.end_time   = event.end_time;
  if (event?.description) seed.short_desc = event.description;

  const row = {
    id:         `epl_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`,
    event_id:   event.id,
    token:      browserToken(),
    status:     "draft",
    data:       seed,
    updated_at: new Date().toISOString(),
  };
  const { data, error } = await supabase
    .from("sprout_event_portals")
    .insert(row)
    .select()
    .maybeSingle();
  if (error) return { data: null, error: error.message };
  return { data: mergePortalRow(data || row), error: null };
}

/** Rotate a portal's token, killing the old link. Returns { data, error }. */
export async function regeneratePortalToken(portalId) {
  const supabase = getSupabase();
  const token = browserToken();
  const { data, error } = await supabase
    .from("sprout_event_portals")
    .update({ token, updated_at: new Date().toISOString() })
    .eq("id", portalId)
    .select()
    .maybeSingle();
  if (error) return { data: null, error: error.message };
  return { data: data ? mergePortalRow(data) : null, error: null };
}

/**
 * Staff edit of one portal answer (e.g. the shared "More details" box). Re-reads the
 * row first so it never overwrites answers the host saved since the page loaded.
 * Returns { data: portal | null, error }.
 */
export async function updatePortalAnswer(portalId, key, value) {
  const supabase = getSupabase();
  const { data: row, error: readErr } = await supabase
    .from("sprout_event_portals")
    .select("data")
    .eq("id", portalId)
    .maybeSingle();
  if (readErr) return { data: null, error: readErr.message };
  const { data, error } = await supabase
    .from("sprout_event_portals")
    .update({ data: { ...(row?.data || {}), [key]: value }, updated_at: new Date().toISOString() })
    .eq("id", portalId)
    .select()
    .maybeSingle();
  if (error) return { data: null, error: error.message };
  return { data: data ? mergePortalRow(data) : null, error: null };
}

/** Delete a portal (and with it, its link). Returns { error }. */
export async function deleteEventPortal(portalId) {
  const supabase = getSupabase();
  const { error } = await supabase.from("sprout_event_portals").delete().eq("id", portalId);
  return { error: error?.message ?? null };
}

/* ─── Program form ───────────────────────────────────────────────────────────── */
// Artists and musicians send their program info (bio, photo, links) through one
// public link per event (/program/[token], see lib/programForm.js). Submissions live
// in their own table so a staff save of the event can never wipe them. These are the
// LOGGED-IN staff side.

const mergeProgramForm = (row) => row && ({ id: row.id, event_id: row.event_id, token: row.token, createdAt: row.created_at });

/** The event's form link (or null) and every submission, oldest first. */
export async function fetchEventProgram(eventId) {
  const supabase = getSupabase();
  const [form, entries] = await Promise.all([
    supabase.from("sprout_program_forms").select("id,event_id,token,created_at").eq("event_id", eventId).maybeSingle(),
    supabase.from("sprout_program_entries").select("id,event_id,data,created_at,updated_at").eq("event_id", eventId).order("created_at", { ascending: true }),
  ]);
  const error = form.error?.message || entries.error?.message || null;
  return { data: { form: mergeProgramForm(form.data), entries: entries.data || [] }, error };
}

/** Create the event's participant form link. Returns { data: form | null, error }. */
export async function createProgramForm(eventId) {
  const supabase = getSupabase();
  const row = {
    id: `pgf_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
    event_id: eventId,
    token: browserToken(),
    updated_at: new Date().toISOString(),
  };
  const { data, error } = await supabase.from("sprout_program_forms").insert(row).select().maybeSingle();
  if (error) return { data: null, error: error.message };
  return { data: mergeProgramForm(data || row), error: null };
}

/** Rotate the form's token, killing the old link. Submissions stay. Returns { data, error }. */
export async function regenerateProgramFormToken(formId) {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from("sprout_program_forms")
    .update({ token: browserToken(), updated_at: new Date().toISOString() })
    .eq("id", formId)
    .select()
    .maybeSingle();
  if (error) return { data: null, error: error.message };
  return { data: mergeProgramForm(data), error: null };
}

/** Delete one submission. Returns { error }. */
export async function deleteProgramEntry(entryId) {
  const supabase = getSupabase();
  const { error } = await supabase.from("sprout_program_entries").delete().eq("id", entryId);
  return { error: error?.message ?? null };
}

/* ─── Guest media upload link ────────────────────────────────────────────────── */
// Guests send photos and video from an event through one public link per event
// (/media/[token], see lib/mediaForm.js). Files go to a Google Drive folder for the
// event; each file or pasted link is a row here. These are the LOGGED-IN staff side.

const mergeMediaForm = (row) => row && ({ id: row.id, event_id: row.event_id, token: row.token, folderId: row.drive_folder_id || null, createdAt: row.created_at });

/** The event's upload link (or null) and every finished upload, newest first. */
export async function fetchEventGuestMedia(eventId) {
  const supabase = getSupabase();
  const [form, uploads] = await Promise.all([
    supabase.from("sprout_media_forms").select("id,event_id,token,drive_folder_id,created_at").eq("event_id", eventId).maybeSingle(),
    supabase.from("sprout_media_uploads").select("id,batch_id,kind,name,mime,size,drive_file_id,url,sender,created_at")
      .eq("event_id", eventId).eq("status", "done").order("created_at", { ascending: false }),
  ]);
  const error = form.error?.message || uploads.error?.message || null;
  return { data: { form: mergeMediaForm(form.data), uploads: uploads.data || [] }, error };
}

/** Create the event's guest upload link. Returns { data: form | null, error }. */
export async function createMediaForm(eventId) {
  const supabase = getSupabase();
  const row = {
    id: `mdf_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
    event_id: eventId,
    token: browserToken(),
    updated_at: new Date().toISOString(),
  };
  const { data, error } = await supabase.from("sprout_media_forms").insert(row).select().maybeSingle();
  if (error) return { data: null, error: error.message };
  return { data: mergeMediaForm(data || row), error: null };
}

/** Rotate the link's token, killing the old link. Uploads stay. Returns { data, error }. */
export async function regenerateMediaFormToken(formId) {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from("sprout_media_forms")
    .update({ token: browserToken(), updated_at: new Date().toISOString() })
    .eq("id", formId)
    .select()
    .maybeSingle();
  if (error) return { data: null, error: error.message };
  return { data: mergeMediaForm(data), error: null };
}

/** Remove one upload from the list. The file itself stays in Drive. Returns { error }. */
export async function deleteGuestMediaUpload(id) {
  const { error } = await getSupabase().from("sprout_media_uploads").delete().eq("id", id);
  return { error: error?.message ?? null };
}

/* ─── Gallery submission form ────────────────────────────────────────────────── */
// Replaces the Gallery Art Submission Google Form (/gallery/[token], see
// lib/galleryForm.js). One link per event plus one standing open-call link that
// /submit emails. Open-call entries get an event when staff assign them.

const mergeGalleryForm = (row) => row && ({ id: row.id, kind: row.kind, event_id: row.event_id, token: row.token, createdAt: row.created_at });
const GALLERY_ENTRY_COLS = "id,form_id,event_id,data,created_at,updated_at";

/** The event's gallery link (or null) and every entry for that event, oldest first. */
export async function fetchEventGallery(eventId) {
  const supabase = getSupabase();
  const [form, entries] = await Promise.all([
    supabase.from("sprout_gallery_forms").select("id,kind,event_id,token,created_at").eq("event_id", eventId).maybeSingle(),
    supabase.from("sprout_gallery_entries").select(GALLERY_ENTRY_COLS).eq("event_id", eventId).order("created_at", { ascending: true }),
  ]);
  const error = form.error?.message || entries.error?.message || null;
  return { data: { form: mergeGalleryForm(form.data), entries: entries.data || [] }, error };
}

/** Create an event's gallery link. Returns { data: form | null, error }. */
export async function createGalleryForm(eventId) {
  const supabase = getSupabase();
  const row = {
    id: `glf_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
    kind: "event",
    event_id: eventId,
    token: browserToken(),
    updated_at: new Date().toISOString(),
  };
  const { data, error } = await supabase.from("sprout_gallery_forms").insert(row).select().maybeSingle();
  if (error) return { data: null, error: error.message };
  return { data: mergeGalleryForm(data || row), error: null };
}

/** Rotate a gallery link's token (kills the old link). Entries stay. */
export async function regenerateGalleryFormToken(formId) {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from("sprout_gallery_forms")
    .update({ token: browserToken(), updated_at: new Date().toISOString() })
    .eq("id", formId)
    .select()
    .maybeSingle();
  if (error) return { data: null, error: error.message };
  return { data: mergeGalleryForm(data), error: null };
}

/** Put an entry on an event (or back to the open call with null). Returns { error }. */
export async function assignGalleryEntry(entryId, eventId) {
  const supabase = getSupabase();
  const { error } = await supabase
    .from("sprout_gallery_entries")
    .update({ event_id: eventId || null, updated_at: new Date().toISOString() })
    .eq("id", entryId);
  return { error: error?.message ?? null };
}

/** Delete one gallery entry. Returns { error }. */
export async function deleteGalleryEntry(entryId) {
  const supabase = getSupabase();
  const { error } = await supabase.from("sprout_gallery_entries").delete().eq("id", entryId);
  return { error: error?.message ?? null };
}

/* ─── Showcase applications ──────────────────────────────────────────────────── */
// Submissions from the public /showcase form. They are inert: accepting one in the
// CRM is what creates or updates a contact, so junk never reaches the relationship
// data. The public write path is the API route (service role); these read and
// manage the rows as a logged-in staff user.

const SHOWCASE_COLS = "id,status,name,email,role,data,contact_id,event_id,token,reminders_sent,last_reminded_at,created_at,updated_at";
const mergeApplication = (r) => ({ ...r, data: r.data || {} });

export async function fetchShowcaseApplications() {
  const { data, error } = await getSupabase()
    .from("sprout_showcase_applications")
    .select(SHOWCASE_COLS)
    .order("created_at", { ascending: false });
  if (error) {
    if (error.code === "42P01" || error.code === "PGRST205") {
      console.warn("fetchShowcaseApplications: table not found — returning none.");
      return [];
    }
    console.warn("fetchShowcaseApplications error:", error.message);
    return [];
  }
  return (data ?? []).map(mergeApplication);
}

/** Patch one application (status, contact_id, event_id, or data). Returns { error }. */
export async function updateShowcaseApplication(id, patch) {
  const { error } = await getSupabase()
    .from("sprout_showcase_applications")
    .update({ ...patch, updated_at: new Date().toISOString() })
    .eq("id", id);
  return { error: error?.message ?? null };
}

export async function deleteShowcaseApplication(id) {
  const { error } = await getSupabase().from("sprout_showcase_applications").delete().eq("id", id);
  return { error: error?.message ?? null };
}

/* ─── Get involved (public /get-involved form) ───────────────────────────────── */
// Entries arrive inert in their own table. "Add as contact" on the Get Involved
// page is the only thing that writes to sprout_contacts.

const INTEREST_COLS = "id,name,email,interests,message,instagram,how_heard,status,contact_id,created_at,updated_at";

/** Every interest-form entry, newest first. Returns { data, error }. */
export async function fetchInterest() {
  const { data, error } = await getSupabase()
    .from("sprout_interest")
    .select(INTEREST_COLS)
    .order("created_at", { ascending: false });
  if (error) return { data: [], error: error.message };
  return { data: data ?? [], error: null };
}

/** Patch one entry (status or contact_id). Returns { error }. */
export async function updateInterest(id, patch) {
  const { error } = await getSupabase()
    .from("sprout_interest")
    .update({ ...patch, updated_at: new Date().toISOString() })
    .eq("id", id);
  return { error: error?.message ?? null };
}

export async function deleteInterest(id) {
  const { error } = await getSupabase().from("sprout_interest").delete().eq("id", id);
  return { error: error?.message ?? null };
}

/* ─── Day Board tasks ────────────────────────────────────────────────────────── */
// sprout_tasks holds the Day Board checklist (see lib/dayBoard.js for the rules). CRM
// follow-ups mirror in by action_key; the contact/org record still owns the next action.

const TASK_COLS = "id,title,category,hours,week_start,day,priority,kind,contact_id,org_id,action_key,due,done,done_at,pushes,carried,created_at,updated_at";
const mergeTask = (r) => ({ ...r, hours: Number(r.hours), pushes: Array.isArray(r.pushes) ? r.pushes : [] });

/** Everything open, plus tasks finished since a date. The board keeps only today's. */
export async function fetchBoardTasks(sinceISO) {
  const { data, error } = await getSupabase()
    .from("sprout_tasks").select(TASK_COLS)
    .or(`done.eq.false,done_at.gte.${sinceISO}T00:00:00Z`);
  if (error) return { data: [], error: error.message };
  return { data: (data ?? []).map(mergeTask), error: null };
}

/** Every task that mirrors a CRM next action, any week, so a follow-up is never added twice. */
export async function fetchTaskActionKeys() {
  const sb = getSupabase();
  const all = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await sb.from("sprout_tasks").select("id,action_key,done")
      .not("action_key", "is", null).order("id").range(from, from + 999);
    if (error) return { data: [], error: error.message };
    all.push(...(data ?? []));
    if (!data || data.length < 1000) break;
  }
  return { data: all, error: null };
}

export async function insertTasks(rows) {
  if (!rows.length) return { error: null };
  const now = new Date().toISOString();
  const { error } = await getSupabase().from("sprout_tasks").insert(rows.map((r) => ({ ...r, updated_at: now })));
  return { error: error?.message ?? null };
}

export async function updateTask(id, patch) {
  const { error } = await getSupabase().from("sprout_tasks")
    .update({ ...patch, updated_at: new Date().toISOString() }).eq("id", id);
  return { error: error?.message ?? null };
}

/** Follow-ups whose CRM action was completed somewhere else in the CRM. */
export async function closeTasks(ids) {
  if (!ids.length) return { error: null };
  const now = new Date().toISOString();
  const { error } = await getSupabase().from("sprout_tasks")
    .update({ done: true, done_at: now, updated_at: now }).in("id", ids).eq("done", false);
  return { error: error?.message ?? null };
}

/** Fresh contact/org records by id, so the Day Board never acts on a stale copy. */
export async function fetchCrmRecordsByIds({ contactIds = [], orgIds = [] }) {
  const sb = getSupabase();
  const out = { contacts: [], orgs: [], error: null };
  if (contactIds.length) {
    const { data, error } = await sb.from("sprout_contacts")
      .select("id,data,org_id,record_type,first_name,last_name,email,relationship_status,next_action_date,created_at")
      .in("id", contactIds);
    if (error) out.error = error.message; else out.contacts = (data ?? []).map(mergeContact);
  }
  if (orgIds.length) {
    const { data, error } = await sb.from("sprout_orgs")
      .select("id,data,name,category,relationship_status,next_action_date,created_at")
      .in("id", orgIds);
    if (error) out.error = error.message; else out.orgs = (data ?? []).map(mergeOrg);
  }
  return out;
}

/** Max's calendar and the Sprout calendar for a date range, read on the server. */
export async function fetchDayBoardCalendar(fromISO, toISO) {
  try {
    const { data } = await getSupabase().auth.getSession();
    const r = await fetch(`/api/day-board/calendar?from=${fromISO}&to=${toISO}`, {
      headers: { Authorization: `Bearer ${data?.session?.access_token || ""}` },
      cache: "no-store",
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) return { data: [], error: j.error || `Calendar unavailable (${r.status})` };
    return { data: j.events || [], error: null };
  } catch (e) {
    return { data: [], error: e?.message || "Calendar unavailable" };
  }
}

/** Every program submission's event id, for the Grant Metrics "artists featured" count. */
// Unique sign-ins per event night, read server-side from every sign-in sheet in the
// SPROUT N TELL Drive folder. Returns { nights: { 'YYYY-MM-DD': n }, sheets, folderUrl, error }.
export async function fetchKioskSignins() {
  try {
    const { data } = await getSupabase().auth.getSession();
    const r = await fetch("/api/grant-metrics/signins", {
      headers: { Authorization: `Bearer ${data?.session?.access_token || ""}` },
      cache: "no-store",
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) return { nights: {}, sheets: [], folderUrl: null, error: j.error || `Sign-ins unavailable (${r.status})` };
    return { nights: j.nights || {}, sheets: j.sheets || [], folderUrl: j.folderUrl || null, error: null };
  } catch (e) {
    return { nights: {}, sheets: [], folderUrl: null, error: e?.message || "Sign-ins unavailable" };
  }
}

// One-click export of every event to the "Sprout Events (CRM export)" Google Sheet.
// Returns { url, rows, error }.
export async function exportEventsToSheet() {
  try {
    const { data } = await getSupabase().auth.getSession();
    const r = await fetch("/api/events/export", {
      method: "POST",
      headers: { Authorization: `Bearer ${data?.session?.access_token || ""}` },
      cache: "no-store",
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) return { error: j.error || `Export failed (${r.status})` };
    return { url: j.url, rows: j.rows, error: null };
  } catch (e) {
    return { error: e?.message || "Export failed" };
  }
}

// Membership invoices read server-side from Stripe (read-only key).
// Returns { invoices: [...], error }.
export async function fetchGivebutterDonations() {
  try {
    const { data } = await getSupabase().auth.getSession();
    const r = await fetch("/api/grant-metrics/donations", {
      headers: { Authorization: `Bearer ${data?.session?.access_token || ""}` },
      cache: "no-store",
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) return { donations: [], error: j.error || `Givebutter unavailable (${r.status})` };
    return { donations: j.donations || [], error: null };
  } catch (e) {
    return { donations: [], error: e?.message || "Givebutter unavailable" };
  }
}

export async function fetchStripeMemberInvoices() {
  try {
    const { data } = await getSupabase().auth.getSession();
    const r = await fetch("/api/members/stripe", {
      headers: { Authorization: `Bearer ${data?.session?.access_token || ""}` },
      cache: "no-store",
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) return { invoices: [], error: j.error || `Stripe unavailable (${r.status})` };
    return { invoices: j.invoices || [], error: null };
  } catch (e) {
    return { invoices: [], error: e?.message || "Stripe unavailable" };
  }
}

/** Every program submission (all events), for the Showcase page's Past participants tab. */
export async function fetchAllProgramEntries() {
  const { data, error } = await getSupabase().from("sprout_program_entries").select("id,event_id,data,created_at");
  if (error) { console.warn("fetchAllProgramEntries error:", error.message); return []; }
  return data ?? [];
}

export async function fetchProgramEntryEventIds() {
  const { data, error } = await getSupabase().from("sprout_program_entries").select("event_id");
  if (error) { console.warn("fetchProgramEntryEventIds error:", error.message); return []; }
  return (data ?? []).map(r => r.event_id);
}

/* ─── Impact surveys ────────────────────────────────────────────────────────── */
// Staff edit the questions (sprout_surveys) and hand out one private link per person
// (sprout_survey_invites). Answers come in through the public /api/survey route.


const surveyToken = () => {
  const b = new Uint8Array(16);
  crypto.getRandomValues(b);
  return btoa(String.fromCharCode(...b)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
};

/** Both surveys, falling back to the built-in defaults for one never edited. */
export async function fetchSurveys() {
  const { data, error } = await getSupabase().from("sprout_surveys").select("id,audience,data,updated_at");
  if (error) console.warn("fetchSurveys error:", error.message);
  const rows = new Map((data ?? []).map(r => [r.id, r]));
  return Object.keys(DEFAULT_SURVEYS).map(aud => {
    const id = `svy_${aud}`;
    const row = rows.get(id);
    return { id, audience: aud, saved: Boolean(row), updated_at: row?.updated_at || null, ...(row ? sanitizeSurvey(row.data) : DEFAULT_SURVEYS[aud]) };
  });
}

/** Save one survey's questions. Returns { error }. */
export async function saveSurvey(s) {
  const data = sanitizeSurvey(s);
  const { error } = await getSupabase().from("sprout_surveys")
    .upsert({ id: s.id, audience: s.audience, data, updated_at: new Date().toISOString() });
  return { error: error?.message ?? null };
}

const INVITE_COLS = "id,survey_id,token,contact_id,name,email,event_ids,questions,answers,sent_at,replied_at,created_at,updated_at";

export async function fetchSurveyInvites() {
  const { data, error } = await getSupabase().from("sprout_survey_invites").select(INVITE_COLS).order("created_at", { ascending: false });
  if (error) { console.warn("fetchSurveyInvites error:", error.message); return []; }
  return data ?? [];
}

/** Create one person's link. Returns { invite } or { error }. */
export async function createSurveyInvite({ survey_id, contact_id = null, name = "", email = "", event_ids = [] }) {
  const now = new Date().toISOString();
  const row = {
    id: `sinv_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
    survey_id, token: surveyToken(), contact_id, name, email, event_ids,
    created_at: now, updated_at: now,
  };
  const { data, error } = await getSupabase().from("sprout_survey_invites").insert(row).select(INVITE_COLS).single();
  if (error) return { error: error.message };
  return { invite: data };
}

/** Patch an invite (sent_at, event_ids, email). Returns { invite } or { error }. */
export async function updateSurveyInvite(id, patch) {
  const { data, error } = await getSupabase().from("sprout_survey_invites")
    .update({ ...patch, updated_at: new Date().toISOString() }).eq("id", id).select(INVITE_COLS).single();
  if (error) return { error: error.message };
  return { invite: data };
}

export async function deleteSurveyInvite(id) {
  const { error } = await getSupabase().from("sprout_survey_invites").delete().eq("id", id);
  return { error: error?.message ?? null };
}

/* ─── Outreach ───────────────────────────────────────────────────────────────── */

const newOutreachId = (p) => `${p}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

export async function fetchOutreachAccounts() {
  const { data, error } = await getSupabase().from("sprout_outreach_accounts").select("*").order("batch").order("created_at");
  return { data: data ?? [], error: error?.message ?? null };
}

export async function createOutreachAccount(fields) {
  const { data, error } = await getSupabase().from("sprout_outreach_accounts")
    .insert({ id: newOutreachId("oac"), ...fields }).select("*").single();
  return { row: data, error: error?.message ?? null };
}

export async function updateOutreachAccount(id, patch) {
  const { data, error } = await getSupabase().from("sprout_outreach_accounts")
    .update({ ...patch, updated_at: new Date().toISOString() }).eq("id", id).select("*").single();
  return { row: data, error: error?.message ?? null };
}

export async function fetchOutreachMessages() {
  const { data, error } = await getSupabase().from("sprout_outreach_messages").select("*").order("position");
  return { data: data ?? [], error: error?.message ?? null };
}

export async function saveOutreachMessage(m) {
  const row = { id: m.id || newOutreachId("omsg"), name: m.name ?? "", body: m.body ?? "", position: m.position ?? 0, updated_at: new Date().toISOString() };
  const { data, error } = await getSupabase().from("sprout_outreach_messages").upsert(row, { onConflict: "id" }).select("*").single();
  return { message: data, error: error?.message ?? null };
}

export async function deleteOutreachMessage(id) {
  const { error } = await getSupabase().from("sprout_outreach_messages").delete().eq("id", id);
  return { error: error?.message ?? null };
}

/** The contact holding this Instagram handle, read fresh from the database. */
export async function findContactByHandle(handle) {
  const h = String(handle || "");
  const f = "data->>instagram_handle.ilike";
  const { data, error } = await getSupabase().from("sprout_contacts")
    .select("id,data,org_id,record_type,first_name,last_name,email,relationship_status,next_action_date,created_at")
    .or(`${f}."${h}",${f}."@${h}",${f}."%instagram.com/${h}%"`);
  if (error) return { contact: null, error: error.message };
  const norm = (v) => String(v || "").toLowerCase().replace(/^@+/, "").replace(/^.*instagram\.com\//, "").replace(/[/?#].*$/, "");
  const row = (data ?? []).find((r) => norm(r.data?.instagram_handle) === h.toLowerCase());
  return { contact: row ? mergeContact(row) : null, error: null };
}

/** One outreach message, read fresh (Claude Code's /comms rewrite writes the body directly). */
export async function fetchOutreachMessage(id) {
  const { data, error } = await getSupabase().from("sprout_outreach_messages").select("*").eq("id", id).maybeSingle();
  return { message: data ?? null, error: error?.message ?? null };
}

/* ─── Booking date requests (staff) ─────────────────────────────────────────── */

async function staffFetch(path, opts = {}) {
  const { data } = await getSupabase().auth.getSession();
  const r = await fetch(path, {
    cache: "no-store",
    ...opts,
    headers: { ...(opts.headers || {}), Authorization: `Bearer ${data?.session?.access_token || ""}` },
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) return { data: null, error: j.error || `Request failed (${r.status})` };
  return { data: j, error: null };
}

/** Every booking date for one event (requested, confirmed, declined), oldest first. */
export async function fetchEventSlots(eventId) {
  const { data, error } = await getSupabase()
    .from("sprout_booking_slots")
    .select("id,date,start_time,end_time,status,decline_reason")
    .eq("event_id", eventId)
    .neq("status", "cancelled")
    .order("date");
  return { data: data || [], error: error?.message || null };
}

/** Date requests waiting on staff, grouped by booking: { data:[group], error }. */
export async function fetchBookingRequests() {
  const { data, error } = await staffFetch("/api/bookings");
  return { data: data?.groups || [], error };
}

/**
 * "Approve onto the calendar" for a whole event: approves its waiting dates, or puts
 * its own date and times on the Program Calendar. { data:{ok,message,event}, error }.
 */
export async function approveEventOnCalendar(eventId) {
  return staffFetch("/api/bookings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ approveEvent: eventId }),
  });
}

/** Move one confirmed booking date (and its Sprout calendar entry). { data:{ok,message,event}, error } */
export async function editBookingSlot({ id, date, start, end }) {
  return staffFetch("/api/bookings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ editSlot: { id, date, start, end } }),
  });
}

/** Remove one booking date (and its Sprout calendar entry). { data:{ok,message,event}, error } */
export async function removeBookingSlot(id) {
  return staffFetch("/api/bookings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ removeSlot: id }),
  });
}

/** Approve/decline slot ids. Approved dates go on the Program Calendar. */
export async function decideBookingSlots({ approve = [], decline = [], reason = "" }) {
  const { data, error } = await staffFetch("/api/bookings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ approve, decline, reason }),
  });
  return { data: data?.results || [], error };
}

/* ─── Inbox (Inbox › Email) ──────────────────────────────────────────────────── */

/** Both inboxes + Instagram outreach replies, marks applied: { data:{items,checkedAt}, error }. */
export async function fetchInboxThreads() {
  return staffFetch("/api/inbox");
}

/** Set a thread's mark ("pinned" | "done" | "ignored"), or clear it with null. CRM only. */
export async function setInboxMark(key, status) {
  const sb = getSupabase();
  const q = status
    ? sb.from("sprout_inbox_triage").upsert({ key, status, updated_at: new Date().toISOString() }, { onConflict: "key" })
    : sb.from("sprout_inbox_triage").delete().eq("key", key);
  const { error } = await q;
  return { error: error?.message || null };
}

/** The Instagram outreach playbook (docs/guides/ig-outreach-protocol.md) as markdown. */
export async function fetchOutreachProtocol() {
  return staffFetch("/api/outreach-protocol");
}
