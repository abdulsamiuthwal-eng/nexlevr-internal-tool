import { Suspense } from 'react';
import { requireRole } from '@/lib/auth/guards';
import { getInternDashboardData } from '@/lib/queries/intern-dashboard';
import { PageHeader } from '@/components/dashboard/page-header';
import { XpProgressCard } from '@/components/dashboard/xp-progress-card';
import { AfterEachQuestCard } from '@/components/intern/after-each-quest-card';
import { CertificateRewardCard } from '@/components/intern/certificate-reward-card';
import { InternQuestList } from '@/components/intern/intern-quest-list';
import { InternStatsRow } from '@/components/intern/intern-stats-row';
import { ResourcesCard } from '@/components/intern/resources-card';
import { SubmissionHistorySection } from '@/components/intern/submission-history-section';
import { TrackSwitcherCard } from '@/components/intern/track-switcher-card';
import InternLoading from './loading';

async function InternWorkspaceContent() {
  const profile = await requireRole('intern');
  const { tasks, submissions, progress } = await getInternDashboardData(profile);

  return (
    <div className="space-y-10">
      <PageHeader
        eyebrow={`Nexlevr Intern Portal · ${profile.track}`}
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
          <TrackSwitcherCard currentTrack={profile.track} />
          <AfterEachQuestCard />
          <InternStatsRow progress={progress} />
        </aside>

        <section className="animate-fade-up-delay space-y-6">
          <InternQuestList tasks={tasks} submissions={submissions} />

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
