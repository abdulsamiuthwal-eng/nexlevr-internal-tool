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
