import { Suspense } from 'react';
import { requireRole } from '@/lib/auth/guards';
import { getInternDashboardData } from '@/lib/queries/intern-dashboard';
import { getQuestMeta } from '@/lib/quests/metadata';
import { getActiveTaskId, isTaskUnlocked } from '@/lib/quests/progression';
import { mapSubmissionsByTaskId } from '@/lib/quests/submission-map';
import { PageHeader } from '@/components/dashboard/page-header';
import { XpProgressCard } from '@/components/dashboard/xp-progress-card';
import { QuestCard } from '@/components/dashboard/quest-card';
import { SubmissionMeta } from '@/components/dashboard/submission-meta';
import { AfterEachQuestCard } from '@/components/intern/after-each-quest-card';
import { CertificateRewardCard } from '@/components/intern/certificate-reward-card';
import { InternStatsRow } from '@/components/intern/intern-stats-row';
import { ResourcesCard } from '@/components/intern/resources-card';
import { SubmissionHistorySection } from '@/components/intern/submission-history-section';
import { Badge } from '@/components/ui/badge';
import InternLoading from './loading';

async function InternWorkspaceContent() {
  const profile = await requireRole('intern');
  const { tasks, submissions, progress } = await getInternDashboardData(profile);

  const submissionByTask = mapSubmissionsByTaskId(submissions);
  const activeTaskId = getActiveTaskId(tasks, submissionByTask);

  return (
    <div className="space-y-10">
      <PageHeader
        eyebrow="Data, Design & Product · AI-Native Full Stack"
        title={`Welcome, ${profile.full_name}`}
        subtitle="Own it end to end. Track your quests, submit live proof of work, and earn your certificate."
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[320px_1fr] lg:gap-10">
        <aside className="space-y-4 lg:sticky lg:top-28 lg:self-start">
          <XpProgressCard
            earnedXp={progress.earnedXp}
            totalXp={progress.totalXp}
            approvedCount={progress.approvedCount}
            totalTasks={progress.totalTasks}
            track={profile.track}
          />
          <AfterEachQuestCard />
          <InternStatsRow progress={progress} />
        </aside>

        <section className="animate-fade-up-delay space-y-6">
          <div>
            {tasks.map((task) => {
              const sub = submissionByTask.get(task.id);
              const unlocked = isTaskUnlocked(task, tasks, submissionByTask);
              const isActive = task.id === activeTaskId;
              const meta = getQuestMeta(task.order_index);

              return (
                <QuestCard
                  key={task.id}
                  task={task}
                  status={sub?.status}
                  active={isActive}
                  locked={!unlocked}
                  winCondition={meta.winCondition}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    {meta.tags.map((tag) => (
                      <Badge key={tag}>{tag}</Badge>
                    ))}
                  </div>
                  {sub ? (
                    <div className="mt-4">
                      <SubmissionMeta
                        liveUrl={sub.live_url}
                        repoUrl={sub.repo_url}
                        updatedAt={sub.updated_at}
                      />
                    </div>
                  ) : null}
                </QuestCard>
              );
            })}
          </div>

          <CertificateRewardCard
            approvedCount={progress.approvedCount}
            totalTasks={progress.totalTasks}
          />

          <SubmissionHistorySection submissions={submissions} />
        </section>
      </div>

      <ResourcesCard />
    </div>
  );
}

export default function InternPage() {
  return (
    <Suspense fallback={<InternLoading />}>
      <InternWorkspaceContent />
    </Suspense>
  );
}
