-- Sudo Technologies CRM Database Schema (Supabase / PostgreSQL)
create table if not exists public.leads (
  id text primary key,
  name text not null,
  phone text not null,
  service text,
  slot text,
  details text,
  source text,
  priority text default 'Hot',
  status text default 'New',
  notes text default '',
  created_at timestamptz default now()
);
alter table public.leads add column if not exists status text default 'New';
alter table public.leads add column if not exists notes text default '';
alter table public.leads enable row level security;
create policy "Allow public insert leads" on public.leads for insert with check (true);
create policy "Allow public select leads" on public.leads for select using (true);
create policy "Allow public update leads" on public.leads for update using (true);
create policy "Allow public delete leads" on public.leads for delete using (true);
