import { CheckCircle2, Clock, FolderKanban } from 'lucide-react';
import { StatCard } from '@/components/dashboard/stat-card';
import type { InternProgress } from '@/types/database';

export function InternStatsRow({ progress }: { progress: InternProgress }) {
  return (
    <div className="grid grid-cols-1 gap-3">
      <StatCard
        icon={FolderKanban}
        label="Assigned"
        value={progress.totalTasks}
        helper="Advanced track quests"
      />
      <StatCard
        icon={Clock}
        label="Pending"
        value={progress.pendingCount}
        helper={
          progress.needsRevisionCount > 0
            ? `${progress.needsRevisionCount} need revision`
            : 'Awaiting reviewer'
        }
      />
      <StatCard
        icon={CheckCircle2}
        label="Approved"
        value={progress.approvedCount}
        helper={`${progress.completionPercent}% complete`}
      />
    </div>
  );
}
