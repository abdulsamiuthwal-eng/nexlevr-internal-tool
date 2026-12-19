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
    <div className="space-y-8">
      <PageHeader
        eyebrow="Reviewer Console · Evaluation"
        title="Intern Reviews"
        subtitle={`Signed in as ${profile.full_name}. Inspect live deployments, leave feedback, and approve quests.`}
      />

      <div className="animate-fade-up-delay grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          icon={Users}
          label="Active Interns"
          value="—"
          helper="Live DB wiring next"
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
        title="Review Queue Ready"
        description="The Nexlevr-styled Reviewer Console is live. In the next step, we will connect real intern rosters, submission links, and Approve / Needs Revision actions."
      />
    </div>
  );
}

export default function ReviewerPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-6">
          <Skeleton className="h-14 w-64" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Skeleton className="h-28 w-full" />
            <Skeleton className="h-28 w-full" />
            <Skeleton className="h-28 w-full" />
          </div>
        </div>
      }
    >
      <ReviewerConsoleContent />
    </Suspense>
  );
}
