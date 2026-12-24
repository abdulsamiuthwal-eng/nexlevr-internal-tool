-- Track kicked-out (banned) intern emails and profile status
alter table public.profiles
  add column if not exists is_kicked boolean not null default false;

create table if not exists public.kicked_emails (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  full_name text not null default '',
  track text not null default '',
  reason text not null default '',
  kicked_by uuid references public.profiles(id) on delete set null,
  kicked_at timestamptz not null default now()
);

alter table public.kicked_emails enable row level security;

-- Reviewers can view, insert, and delete kicked emails
create policy "Reviewers can manage kicked_emails"
  on public.kicked_emails for all to authenticated
  using (
    exists (
      select 1 from public.profiles p where p.id = auth.uid() and p.role = 'reviewer'
    )
  )
  with check (
    exists (
      select 1 from public.profiles p where p.id = auth.uid() and p.role = 'reviewer'
    )
  );

-- Reviewers can update is_kicked on intern profiles
create policy "Reviewers can update intern kick status"
  on public.profiles for update to authenticated
  using (
    exists (
      select 1 from public.profiles p where p.id = auth.uid() and p.role = 'reviewer'
    )
  );

-- Public RPC to check if an email is kicked (used before sign-in/sign-up)
create or replace function public.is_email_kicked(check_email text)
returns boolean
language sql
security definer set search_path = public
as $$
  select exists (
    select 1 from public.kicked_emails
    where lower(email) = lower(trim(check_email))
  );
$$;

grant execute on function public.is_email_kicked(text) to anon, authenticated;
