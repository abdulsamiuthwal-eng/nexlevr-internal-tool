-- Performance & query indexes for submissions and profiles
create index if not exists idx_submissions_intern_status
  on public.submissions (intern_id, status);

create index if not exists idx_submissions_updated_at
  on public.submissions (updated_at desc);

create index if not exists idx_profiles_role
  on public.profiles (role);
