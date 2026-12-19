import { Suspense } from 'react';
import { CheckCircle2, Clock, FolderKanban } from 'lucide-react';
import { requireRole } from '@/lib/auth/guards';
import { PageHeader } from '@/components/dashboard/page-header';
import { StatCard } from '@/components/dashboard/stat-card';
import { XpProgressCard } from '@/components/dashboard/xp-progress-card';
import { QuestCard } from '@/components/dashboard/quest-card';
import { Skeleton } from '@/components/ui/skeleton';
import type { Task } from '@/types/database';

const PREVIEW_TASKS: Task[] = [
  {
    id: 'preview-1',
    title: 'Nexlevr Internal Tool',
    description:
      'Design and ship a full Nexlevr internal tool (task submissions, reviews, and progress per intern) with sign-in, a database, and deployment.',
    xp: 300,
    order_index: 1,
    created_at: '',
  },
  {
    id: 'preview-2',
    title: 'Speed & Accessibility Audit',
    description:
      'Run a full Lighthouse performance and WCAG accessibility audit, fix bottlenecks, and document measurable improvements.',
    xp: 300,
    order_index: 2,
    created_at: '',
  },
];

async function InternWorkspaceContent() {
  const profile = await requireRole('intern');

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Data, Design & Product · AI-Native Full Stack"
        title={`Welcome, ${profile.full_name}`}
        subtitle="Own it end to end. Track your quests, submit live proof of work, and earn your certificate."
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[320px_1fr] lg:gap-10">
        <aside className="space-y-4 lg:sticky lg:top-28 lg:self-start">
          <XpProgressCard
            earnedXp={0}
            totalXp={600}
            approvedCount={0}
            totalTasks={2}
            track={profile.track}
          />
          <div className="grid grid-cols-1 gap-3">
            <StatCard
              icon={FolderKanban}
              label="Assigned"
              value={2}
              helper="Advanced track quests"
            />
            <StatCard
              icon={Clock}
              label="Pending"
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
        </aside>

        <section className="animate-fade-up-delay space-y-2">
          <QuestCard
            task={PREVIEW_TASKS[0]}
            active
            winCondition="A deployed tool with sign-in that tracks at least one intern end to end."
          />
          <QuestCard
            task={PREVIEW_TASKS[1]}
            locked
            winCondition="Clear Quest 1 to unlock this mission."
          />
        </section>
      </div>
    </div>
  );
}

export default function InternPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-6">
          <Skeleton className="h-14 w-72" />
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[320px_1fr]">
            <Skeleton className="h-72 w-full" />
            <Skeleton className="h-80 w-full" />
          </div>
        </div>
      }
    >
      <InternWorkspaceContent />
    </Suspense>
  );
}
