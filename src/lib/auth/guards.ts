import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { getCurrentSession } from './session';
import type { Profile, UserRole } from '@/types/database';

export async function requireAuth(): Promise<Profile> {
  const session = await getCurrentSession();

  if (!session || !session.profile) {
    redirect('/login');
  }

  if (session.profile.is_kicked) {
    const supabase = await createClient();
    await supabase.auth.signOut();
    redirect('/login?error=kicked');
  }

  return session.profile;
}

export async function requireRole(role: UserRole): Promise<Profile> {
  const profile = await requireAuth();

  if (profile.role !== role) {
    redirect(profile.role === 'reviewer' ? '/reviewer' : '/intern');
  }

  return profile;
}
