import { Suspense } from 'react';
import { requireAuth } from '@/lib/auth/guards';
import { DashboardShell } from '@/components/dashboard/dashboard-shell';
import { Skeleton } from '@/components/ui/skeleton';

async function AuthenticatedShell({
  children,
}: {
  children: React.ReactNode;
}) {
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
        <div className="min-h-screen bg-zinc-50 p-6">
          <div className="mx-auto max-w-6xl space-y-6">
            <Skeleton className="h-14 w-full" />
            <Skeleton className="h-40 w-full" />
          </div>
        </div>
      }
    >
      <AuthenticatedShell>{children}</AuthenticatedShell>
    </Suspense>
  );
}
