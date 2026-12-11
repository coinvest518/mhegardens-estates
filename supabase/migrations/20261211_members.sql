-- Members: a copy of the site's Firebase accounts, so signups can be counted and looked up in Supabase.
-- Filled two ways:
--   1. /api/cron/sync-members (daily Vercel cron) copies every Firebase account.
--   2. /api/members/seen runs when someone signs in on mhegardens.xyz and stamps the *_seen_on_site times.
-- The Firebase project (omni-ai) can hold accounts from other apps too: rows with first_seen_on_site
-- or a matching lead are the ones that used this site.
-- Additive only. Server-only table (RLS on, no policies); the service role key bypasses RLS.

create table if not exists public.members (
  firebase_uid        text primary key,
  email               text,
  name                text,
  provider            text,
  firebase_created_at timestamptz,
  last_sign_in_at     timestamptz,
  first_seen_on_site  timestamptz,
  last_seen_on_site   timestamptz,
  synced_at           timestamptz not null default now()
);

alter table public.members enable row level security;

create index if not exists members_created_idx on public.members (firebase_created_at desc);
create index if not exists members_seen_idx on public.members (first_seen_on_site desc) where first_seen_on_site is not null;

-- Called on sign-in: upsert the account and stamp site visits (first visit is kept once set).
create or replace function public.member_seen(
  p_uid text,
  p_email text,
  p_name text,
  p_provider text,
  p_created_at timestamptz,
  p_last_sign_in_at timestamptz
) returns void
language sql
security invoker
set search_path = ''
as $$
  insert into public.members as m
    (firebase_uid, email, name, provider, firebase_created_at, last_sign_in_at, first_seen_on_site, last_seen_on_site, synced_at)
  values
    (p_uid, p_email, p_name, p_provider, p_created_at, p_last_sign_in_at, now(), now(), now())
  on conflict (firebase_uid) do update set
    email               = coalesce(excluded.email, m.email),
    name                = coalesce(excluded.name, m.name),
    provider            = coalesce(excluded.provider, m.provider),
    firebase_created_at = coalesce(excluded.firebase_created_at, m.firebase_created_at),
    last_sign_in_at     = coalesce(excluded.last_sign_in_at, m.last_sign_in_at),
    first_seen_on_site  = coalesce(m.first_seen_on_site, now()),
    last_seen_on_site   = now(),
    synced_at           = now();
$$;

revoke execute on function public.member_seen(text, text, text, text, timestamptz, timestamptz) from public, anon, authenticated;
grant execute on function public.member_seen(text, text, text, text, timestamptz, timestamptz) to service_role;
