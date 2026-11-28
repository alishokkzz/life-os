-- Optional cloud-sync table. Run in the Supabase SQL editor.
create table if not exists public.life_records (
 id uuid primary key, user_id uuid not null references auth.users(id) on delete cascade,
 record_type text not null check (record_type in ('tasks','projects','notes','events','journal','transactions','places','areas','habits')),
 payload jsonb not null, updated_at timestamptz not null default now(), deleted_at timestamptz
);
alter table public.life_records enable row level security;
create policy "users manage only their records" on public.life_records for all to authenticated using (auth.uid()=user_id) with check (auth.uid()=user_id);
create index if not exists life_records_user_updated on public.life_records(user_id,updated_at desc);
