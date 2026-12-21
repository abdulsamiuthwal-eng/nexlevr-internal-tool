import { Suspense } from 'react';
import { requireAuth } from '@/lib/auth/guards';
import { SettingsWorkspace } from '@/components/settings/settings-workspace';
import { Skeleton } from '@/components/ui/skeleton';

async function SettingsContent() {
  const profile = await requireAuth();
  return <SettingsWorkspace profile={profile} />;
}

export default function SettingsPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-6">
          <Skeleton className="h-14 w-64" />
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[300px_1fr]">
            <Skeleton className="h-72 w-full" />
            <Skeleton className="h-96 w-full" />
          </div>
        </div>
      }
    >
      <SettingsContent />
    </Suspense>
  );
}
