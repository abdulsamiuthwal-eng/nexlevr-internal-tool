import { redirect } from 'next/navigation';
import { getCurrentSession } from './session';
import type { Profile, UserRole } from '@/types/database';

export async function requireAuth(): Promise<Profile> {
  const session = await getCurrentSession();

  if (!session || !session.profile) {
    redirect('/login');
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
