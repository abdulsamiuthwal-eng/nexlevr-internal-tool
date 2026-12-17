import { createClient } from '@/lib/supabase/server';
import type { Profile } from '@/types/database';

export async function getCurrentSession(): Promise<{
  userId: string;
  email: string;
  profile: Profile | null;
} | null> {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return null;
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single<Profile>();

  return {
    userId: user.id,
    email: user.email ?? '',
    profile: profile ?? null,
  };
}
