import { CheckCircle2, ClipboardCheck, Inbox, Users } from 'lucide-react';
import { StatCard } from '@/components/dashboard/stat-card';
import type { ReviewerSummary } from '@/types/database';

export function ReviewerStatsGrid({ summary }: { summary: ReviewerSummary }) {
  return (
    <div className="animate-fade-up-delay grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard
        icon={Users}
        label="Active Interns"
        value={summary.totalInterns}
        helper="Enrolled across all tracks"
      />
      <StatCard
        icon={Inbox}
        label="Pending Queue"
        value={summary.pendingCount}
        helper="Awaiting evaluation"
      />
      <StatCard
        icon={CheckCircle2}
        label="Approved"
        value={summary.approvedCount}
        helper={`${summary.totalSubmissions} total submissions`}
      />
      <StatCard
        icon={ClipboardCheck}
        label="Needs Revision"
        value={summary.needsRevisionCount}
        helper={`${summary.reviewedCount} reviewed overall`}
      />
    </div>
  );
}
