-- ClipGenius Initial Database Schema Migration
-- Creates profiles, video_projects, and generated_clips tables with RLS and triggers.

-- 1. Profiles table (linked to auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Video Projects table
create table if not exists public.video_projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  source_type text not null check (source_type in ('url', 'upload')),
  source_url text not null,
  status text not null default 'pending' check (status in ('pending', 'processing', 'completed', 'failed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. Generated Clips table
create table if not exists public.generated_clips (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.video_projects(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  start_seconds numeric not null check (start_seconds >= 0),
  end_seconds numeric not null check (end_seconds > start_seconds),
  storage_path text,
  status text not null default 'pending' check (status in ('pending', 'processing', 'ready', 'failed')),
  created_at timestamptz not null default now()
);

-- Indexes for query performance
create index if not exists video_projects_user_id_idx on public.video_projects(user_id);
create index if not exists video_projects_created_at_idx on public.video_projects(created_at desc);
create index if not exists generated_clips_project_id_idx on public.generated_clips(project_id);
create index if not exists generated_clips_user_id_idx on public.generated_clips(user_id);

-- Updated_at trigger function
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists on_profiles_updated on public.profiles;
create trigger on_profiles_updated
  before update on public.profiles
  for each row execute function public.handle_updated_at();

drop trigger if exists on_video_projects_updated on public.video_projects;
create trigger on_video_projects_updated
  before update on public.video_projects
  for each row execute function public.handle_updated_at();

-- Automatic profile creation on user signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', split_part(new.email, '@', 1)),
    new.raw_user_meta_data ->> 'avatar_url'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Enable Row Level Security (RLS) on all user-data tables
alter table public.profiles enable row level security;
alter table public.video_projects enable row level security;
alter table public.generated_clips enable row level security;

-- RLS Policies for profiles
create policy "Users can view their own profile"
  on public.profiles for select
  to authenticated
  using (auth.uid() = id);

create policy "Users can update their own profile"
  on public.profiles for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

create policy "Users can insert their own profile"
  on public.profiles for insert
  to authenticated
  with check (auth.uid() = id);

-- RLS Policies for video_projects
create policy "Users can view their own video projects"
  on public.video_projects for select
  to authenticated
  using (auth.uid() = user_id);

create policy "Users can create their own video projects"
  on public.video_projects for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "Users can update their own video projects"
  on public.video_projects for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete their own video projects"
  on public.video_projects for delete
  to authenticated
  using (auth.uid() = user_id);

-- RLS Policies for generated_clips
create policy "Users can view their own generated clips"
  on public.generated_clips for select
  to authenticated
  using (auth.uid() = user_id);

create policy "Users can create their own generated clips"
  on public.generated_clips for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "Users can update their own generated clips"
  on public.generated_clips for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete their own generated clips"
  on public.generated_clips for delete
  to authenticated
  using (auth.uid() = user_id);
