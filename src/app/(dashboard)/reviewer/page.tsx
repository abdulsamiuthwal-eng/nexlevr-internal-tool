import { Suspense } from 'react';
import { ClipboardCheck, Users, Inbox } from 'lucide-react';
import { requireRole } from '@/lib/auth/guards';
import { PageHeader } from '@/components/dashboard/page-header';
import { StatCard } from '@/components/dashboard/stat-card';
import { EmptyState } from '@/components/ui/empty-state';
import { Skeleton } from '@/components/ui/skeleton';

async function ReviewerConsoleContent() {
  const profile = await requireRole('reviewer');

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reviewer Console"
        subtitle={`Signed in as ${profile.full_name} · Evaluate submissions & track intern progress`}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          icon={Users}
          label="Active Interns"
          value="—"
          helper="Connected in Day 7"
        />
        <StatCard
          icon={Inbox}
          label="Pending Queue"
          value="—"
          helper="Awaiting review"
        />
        <StatCard
          icon={ClipboardCheck}
          label="Reviewed"
          value="—"
          helper="Approved or revised"
        />
      </div>

      <EmptyState
        icon={ClipboardCheck}
        title="Review Queue Ready for Wiring"
        description="The shared Reviewer layout and KPI overview are live. Next, we will connect the live intern roster and review actions."
      />
    </div>
  );
}

export default function ReviewerPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-6">
          <Skeleton className="h-10 w-64" />
          <Skeleton className="h-32 w-full" />
        </div>
      }
    >
      <ReviewerConsoleContent />
    </Suspense>
  );
}
