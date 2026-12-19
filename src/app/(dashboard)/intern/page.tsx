import { Suspense } from 'react';
import { CheckCircle2, Clock, FolderKanban, Sparkles } from 'lucide-react';
import { requireRole } from '@/lib/auth/guards';
import { PageHeader } from '@/components/dashboard/page-header';
import { StatCard } from '@/components/dashboard/stat-card';
import { XpProgressCard } from '@/components/dashboard/xp-progress-card';
import { EmptyState } from '@/components/ui/empty-state';
import { Skeleton } from '@/components/ui/skeleton';

async function InternWorkspaceContent() {
  const profile = await requireRole('intern');

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Welcome, ${profile.full_name}`}
        subtitle={`Track: ${profile.track}`}
      />

      <XpProgressCard
        earnedXp={0}
        totalXp={600}
        approvedCount={0}
        totalTasks={2}
        track={profile.track}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          icon={FolderKanban}
          label="Assigned Quests"
          value={2}
          helper="Advanced track"
        />
        <StatCard
          icon={Clock}
          label="Pending Review"
          value={0}
          helper="Awaiting reviewer"
        />
        <StatCard
          icon={CheckCircle2}
          label="Approved"
          value={0}
          helper="Completed quests"
        />
      </div>

      <EmptyState
        icon={Sparkles}
        title="Quest List & Submission Form Coming Next"
        description="Your shared dashboard shell and XP tracker are ready. Next, we will connect live quests and project submissions from Supabase."
      />
    </div>
  );
}

export default function InternPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-6">
          <Skeleton className="h-10 w-64" />
          <Skeleton className="h-36 w-full" />
        </div>
      }
    >
      <InternWorkspaceContent />
    </Suspense>
  );
}
