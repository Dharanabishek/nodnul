-- Dedicated NodNul Supabase schema (separate from CRAMS).
-- Enables Row Level Security on all tables.

-- 1. User profiles
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  company text,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can view own profile"
  on public.profiles
  for select
  to authenticated
  using (auth.uid() = id);

create policy "Users can insert own profile"
  on public.profiles
  for insert
  to authenticated
  with check (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles
  for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Automatically create a profile row when a new auth user signs up,
-- including when email confirmation is pending.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, company)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    nullif(trim(coalesce(new.raw_user_meta_data ->> 'company', '')), '')
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();

-- 2. Service requests
create table if not exists public.service_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  service_type text not null check (service_type in ('website', 'mobile_app', 'automation', 'other')),
  description text not null,
  status text not null default 'new' check (status in ('new', 'in_review', 'in_progress', 'done')),
  created_at timestamptz not null default now()
);

alter table public.service_requests enable row level security;

create policy "Users can view own service requests"
  on public.service_requests
  for select
  to authenticated
  using (auth.uid() = user_id);

create policy "Users can insert own service requests"
  on public.service_requests
  for insert
  to authenticated
  with check (auth.uid() = user_id);

-- 3. Reache waitlist signups (server-only via SUPABASE_SERVICE_ROLE_KEY)
create table if not exists public.waitlist_signups (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  product text not null default 'reache',
  created_at timestamptz not null default now(),
  consent boolean not null default false
);

alter table public.waitlist_signups enable row level security;

-- 4. Contact messages (server-only via SUPABASE_SERVICE_ROLE_KEY)
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  topic text not null,
  message text not null,
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;
