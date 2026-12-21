import { Suspense } from 'react';
import { connection } from 'next/server';
import { requireAuth } from '@/lib/auth/guards';
import { DashboardShell } from '@/components/dashboard/dashboard-shell';
import { Skeleton } from '@/components/ui/skeleton';

async function AuthenticatedShell({
  children,
}: {
  children: React.ReactNode;
}) {
  await connection();
  const profile = await requireAuth();
  return <DashboardShell profile={profile}>{children}</DashboardShell>;
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[var(--paper)] p-6 pt-28">
          <div className="mx-auto max-w-[1200px] space-y-6">
            <Skeleton className="h-14 w-72" />
            <Skeleton className="h-64 w-full" />
          </div>
        </div>
      }
    >
      <AuthenticatedShell>{children}</AuthenticatedShell>
    </Suspense>
  );
}
