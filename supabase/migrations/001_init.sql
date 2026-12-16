-- 1. Profiles table (extends Supabase auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default 'Intern',
  email text unique not null,
  role text not null default 'intern' check (role in ('intern', 'reviewer')),
  track text not null default 'AI-Native Full Stack (Advanced)',
  created_at timestamptz not null default now()
);

-- 2. Tasks / Quests table
create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  xp integer not null default 300,
  order_index integer not null default 1,
  created_at timestamptz not null default now()
);

-- Seed initial Advanced Track quests
insert into public.tasks (title, description, xp, order_index)
values
  (
    'Quest 1: Nexlevr Internal Tool',
    'Design and ship a full Nexlevr internal tool (task submissions, reviews, and progress per intern) with sign-in, a database, and deployment.',
    300,
    1
  ),
  (
    'Quest 2: Speed & Accessibility Audit',
    'Run a full Lighthouse performance and WCAG accessibility audit, fix bottlenecks, and document measurable improvements.',
    300,
    2
  )
on conflict do nothing;

-- 3. Submissions table (tracks intern work & reviewer feedback)
create table if not exists public.submissions (
  id uuid primary key default gen_random_uuid(),
  intern_id uuid not null references public.profiles(id) on delete cascade,
  task_id uuid not null references public.tasks(id) on delete cascade,
  live_url text not null,
  repo_url text not null,
  notes text default '',
  status text not null default 'pending' check (status in ('pending', 'approved', 'needs_revision')),
  reviewer_feedback text default '',
  reviewed_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (intern_id, task_id)
);

-- 4. Enable Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.tasks enable row level security;
alter table public.submissions enable row level security;

-- Profiles policies
create policy "Users can view all profiles"
  on public.profiles for select to authenticated using (true);

create policy "Users can update own profile"
  on public.profiles for update to authenticated using (auth.uid() = id);

-- Tasks policies
create policy "Authenticated users can view tasks"
  on public.tasks for select to authenticated using (true);

-- Submissions policies
create policy "Interns can view own submissions and reviewers can view all"
  on public.submissions for select to authenticated
  using (
    auth.uid() = intern_id
    or exists (
      select 1 from public.profiles p where p.id = auth.uid() and p.role = 'reviewer'
    )
  );

create policy "Interns can insert own submissions"
  on public.submissions for insert to authenticated
  with check (auth.uid() = intern_id);

create policy "Interns can update own pending/revision submissions; reviewers can review any"
  on public.submissions for update to authenticated
  using (
    auth.uid() = intern_id
    or exists (
      select 1 from public.profiles p where p.id = auth.uid() and p.role = 'reviewer'
    )
  );

-- 5. Auto-create profile row when a new user signs up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    new.email,
    coalesce(new.raw_user_meta_data->>'role', 'intern')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
