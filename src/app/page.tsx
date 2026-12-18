import { redirect } from 'next/navigation';
import { getCurrentSession } from '@/lib/auth/session';

export default async function HomePage() {
  const session = await getCurrentSession();

  if (!session?.profile) {
    redirect('/login');
  }

  redirect(session.profile.role === 'reviewer' ? '/reviewer' : '/intern');
}
