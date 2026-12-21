-- Ensure public.handle_new_user() persists selected track from signup metadata
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email, role, track)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    new.email,
    coalesce(new.raw_user_meta_data->>'role', 'intern'),
    coalesce(nullif(new.raw_user_meta_data->>'track', ''), 'AI-Native Full Stack (Advanced)')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;
