-- Additive only: link a lead to the Firebase account made for it on submit.
-- Nullable, no default, no backfill — existing rows are not touched.
-- Run in Supabase SQL Editor when ready. Until then, the site logs and skips saving the uid.
alter table public.leads add column if not exists firebase_uid text;
create index if not exists leads_firebase_uid_idx on public.leads (firebase_uid) where firebase_uid is not null;
