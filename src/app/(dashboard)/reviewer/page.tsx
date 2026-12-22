import { Suspense } from 'react';
import { requireRole } from '@/lib/auth/guards';
import { getReviewerDashboardData } from '@/lib/queries/reviewer-dashboard';
import { PageHeader } from '@/components/dashboard/page-header';
import { ReviewerStatsGrid } from '@/components/reviewer/reviewer-stats-grid';
import { InternRosterSection } from '@/components/reviewer/intern-roster-section';
import ReviewerLoading from './loading';

async function ReviewerConsoleContent() {
  const profile = await requireRole('reviewer');
  const { internProgressList, summary } =
    await getReviewerDashboardData(profile);

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Reviewer Console · All Tracks Evaluation"
        title="Intern Reviews"
        subtitle={`Signed in as ${profile.full_name}. Track cohort progress, inspect portfolio links, and evaluate submitted quests.`}
      />

      <ReviewerStatsGrid summary={summary} />

      <InternRosterSection internProgressList={internProgressList} />
    </div>
  );
}

export default function ReviewerPage() {
  return (
    <Suspense fallback={<ReviewerLoading />}>
      <ReviewerConsoleContent />
    </Suspense>
  );
}
