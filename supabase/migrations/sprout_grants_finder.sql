-- Grants section (2026-12-07). Built on the Career Desk model:
--   funders      = the lasting record (watched or not), yearly cycle, eligibility, brief
--   grant leads  = what a scan finds; Max tracks, watches or dismisses each (reason required)
--   grant scans  = one row per scan run (weekly pg_cron job or Scan now)
--   settings     = the Finder rules (id 'rules')
-- sprout_grants (the openings, kept from the old Grant Tool v2) is locked to signed-in staff.

-- 0. Backup of the 9 grants before anything touches them (RLS on, no policies = service role only).
create table if not exists public.sprout_grants_backup_20261207 as select * from public.sprout_grants;
alter table public.sprout_grants_backup_20261207 enable row level security;

-- 1. Funders
create table if not exists public.sprout_funders (
  id         text primary key,
  name       text not null,
  watched    boolean not null default false,
  org_id     text,
  data       jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index if not exists sprout_funders_name_key on public.sprout_funders (lower(name));

-- 2. Scans
create table if not exists public.sprout_grant_scans (
  id          text primary key,
  trigger     text not null check (trigger in ('weekly', 'manual')),
  status      text not null default 'running' check (status in ('running', 'done', 'failed')),
  counts      jsonb not null default '{}'::jsonb,
  error       text,
  started_at  timestamptz not null default now(),
  finished_at timestamptz
);

-- 3. Leads
create table if not exists public.sprout_grant_leads (
  id          text primary key,
  dedupe_key  text not null unique,
  funder_id   text references public.sprout_funders(id) on delete set null,
  funder_name text not null,
  title       text not null,
  url         text,
  status      text not null default 'review'
              check (status in ('review', 'filtered', 'dismissed', 'tracked', 'waiting')),
  score       int,
  reason      text,
  data        jsonb not null default '{}'::jsonb,
  scan_id     text references public.sprout_grant_scans(id) on delete set null,
  created_at  timestamptz not null default now(),
  decided_at  timestamptz
);
create index if not exists sprout_grant_leads_status_idx on public.sprout_grant_leads (status);

-- 4. Settings (rules)
create table if not exists public.sprout_grant_settings (
  id         text primary key,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- 5. RLS: signed-in staff only, same as every other CRM table
do $$
declare t text;
begin
  foreach t in array array['sprout_funders','sprout_grant_scans','sprout_grant_leads','sprout_grant_settings','sprout_grants'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists authenticated_all on public.%I', t);
    execute format('create policy authenticated_all on public.%I for all to authenticated using (true) with check (true)', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
    execute format('grant select, insert, update, delete on public.%I to service_role', t);
  end loop;
end $$;

-- 6. Close the old public access on sprout_grants (the retired Grant Tool v2 used the anon key)
drop policy if exists anon_all on public.sprout_grants;
drop policy if exists "Allow all" on public.sprout_grants;
revoke all on public.sprout_grants from anon;
