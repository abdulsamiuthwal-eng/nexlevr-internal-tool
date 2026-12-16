-- 1. Profiles table (extends Supabase auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default 'Intern',
  email text unique not null,
  role text not null default 'intern' check (role in ('intern', 'reviewer')),
  track text not null default 'AI-Native Full Stack (Advanced)',
  created_at timestamptz not null default now()
);
