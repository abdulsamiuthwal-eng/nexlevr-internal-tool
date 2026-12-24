import { getAllInterns } from './profiles';
import { getKickedEmails } from './kicked-emails';
import { getAllTasks } from './tasks';
import { getAllSubmissionsForReviewer } from './submissions';
import { computeInternProgress } from './progress';
import { computeReviewerSummary } from '@/lib/reviewer/summary';
import type { Profile, ReviewerDashboardData } from '@/types/database';

export async function getReviewerDashboardData(
  profile: Profile
): Promise<ReviewerDashboardData> {
  const [interns, kickedEmails, tasks, submissions] = await Promise.all([
    getAllInterns(),
    getKickedEmails(),
    getAllTasks(),
    getAllSubmissionsForReviewer(),
  ]);

  const internProgressList = interns
    .map((intern) => computeInternProgress(intern, tasks, submissions))
    .sort((a, b) => {
      if (b.pendingCount !== a.pendingCount) return b.pendingCount - a.pendingCount;
      if (b.earnedXp !== a.earnedXp) return b.earnedXp - a.earnedXp;
      return a.intern.full_name.localeCompare(b.intern.full_name);
    });

  const summary = computeReviewerSummary(interns, submissions);

  return {
    profile,
    interns,
    kickedEmails,
    tasks,
    submissions,
    internProgressList,
    summary,
  };
}
