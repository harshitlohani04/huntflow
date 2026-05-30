create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.jobs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  company text not null,
  role text not null,
  status text not null default 'saved' check (
    status in ('saved', 'applied', 'interview', 'offer', 'rejected', 'archived')
  ),
  location text,
  job_url text,
  job_description text,
  resume_text text,
  tailored_resume text,
  match_percentage integer check (
    match_percentage is null or (match_percentage >= 0 and match_percentage <= 100)
  ),
  suggestions jsonb not null default '[]'::jsonb,
  notes text,
  contact_name text,
  contact_email text,
  deadline date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.resume_analyses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  job_id uuid references public.jobs(id) on delete set null,
  job_url text,
  job_description text not null,
  original_resume text not null,
  tailored_resume text not null,
  match_percentage integer not null check (match_percentage >= 0 and match_percentage <= 100),
  matched_keywords text[] not null default '{}',
  missing_keywords text[] not null default '{}',
  suggestions jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists touch_profiles_updated_at on public.profiles;
create trigger touch_profiles_updated_at
before update on public.profiles
for each row execute function public.touch_updated_at();

drop trigger if exists touch_jobs_updated_at on public.jobs;
create trigger touch_jobs_updated_at
before update on public.jobs
for each row execute function public.touch_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name')
  )
  on conflict (id) do update
    set email = excluded.email,
        full_name = excluded.full_name;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.jobs enable row level security;
alter table public.resume_analyses enable row level security;

drop policy if exists "profiles are readable by owner" on public.profiles;
create policy "profiles are readable by owner"
on public.profiles for select
using (auth.uid() = id);

drop policy if exists "profiles are editable by owner" on public.profiles;
create policy "profiles are editable by owner"
on public.profiles for update
using (auth.uid() = id)
with check (auth.uid() = id);

drop policy if exists "jobs are readable by owner" on public.jobs;
create policy "jobs are readable by owner"
on public.jobs for select
using (auth.uid() = user_id);

drop policy if exists "jobs are insertable by owner" on public.jobs;
create policy "jobs are insertable by owner"
on public.jobs for insert
with check (auth.uid() = user_id);

drop policy if exists "jobs are editable by owner" on public.jobs;
create policy "jobs are editable by owner"
on public.jobs for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "jobs are deletable by owner" on public.jobs;
create policy "jobs are deletable by owner"
on public.jobs for delete
using (auth.uid() = user_id);

drop policy if exists "analyses are readable by owner" on public.resume_analyses;
create policy "analyses are readable by owner"
on public.resume_analyses for select
using (auth.uid() = user_id);

drop policy if exists "analyses are insertable by owner" on public.resume_analyses;
create policy "analyses are insertable by owner"
on public.resume_analyses for insert
with check (auth.uid() = user_id);
