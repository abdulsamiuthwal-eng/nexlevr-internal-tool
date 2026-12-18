import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { getCurrentSession } from '@/lib/auth/session';

async function RoleRedirect() {
  const session = await getCurrentSession();

  if (!session?.profile) {
    redirect('/login');
  }

  redirect(session.profile.role === 'reviewer' ? '/reviewer' : '/intern');
  return null;
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-zinc-50 text-sm text-zinc-500">
          Loading...
        </main>
      }
    >
      <RoleRedirect />
    </Suspense>
  );
}
