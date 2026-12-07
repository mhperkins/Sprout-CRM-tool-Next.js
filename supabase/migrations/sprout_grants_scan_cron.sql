-- Weekly Finder scan (2026-12-07). Two jobs, one per scan run, each with its own 300s budget on
-- Vercel. 12:30 / 12:33 UTC Monday = 7:30am EST (8:30am EDT), before the 9am email reads it.
-- Same Vault secret as sprout-day-board-summaries; /api/cron/grants-scan checks its sha256 in
-- sprout_cron_keys (name 'summaries'). Applied through the Supabase MCP, recorded here.

select cron.schedule('sprout-grants-scan-watched', '30 12 * * 1', $job$
  select net.http_post(
    url := 'https://sprout-crm-tool-next-js.vercel.app/api/cron/grants-scan',
    headers := jsonb_build_object('Content-Type', 'application/json',
      'Authorization', 'Bearer ' || (select decrypted_secret from vault.decrypted_secrets where name = 'sprout_cron_secret')),
    body := '{"mode":"watched"}'::jsonb,
    timeout_milliseconds := 55000)
$job$);

select cron.schedule('sprout-grants-scan-new', '33 12 * * 1', $job$
  select net.http_post(
    url := 'https://sprout-crm-tool-next-js.vercel.app/api/cron/grants-scan',
    headers := jsonb_build_object('Content-Type', 'application/json',
      'Authorization', 'Bearer ' || (select decrypted_secret from vault.decrypted_secrets where name = 'sprout_cron_secret')),
    body := '{"mode":"new"}'::jsonb,
    timeout_milliseconds := 55000)
$job$);
