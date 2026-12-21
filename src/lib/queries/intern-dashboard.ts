import { getAllTasks } from './tasks';
import { getSubmissionsByIntern } from './submissions';
import { computeInternProgress } from './progress';
import type { InternDashboardData, Profile } from '@/types/database';

export async function getInternDashboardData(
  profile: Profile
): Promise<InternDashboardData> {
  const [tasks, submissions] = await Promise.all([
    getAllTasks(),
    getSubmissionsByIntern(profile.id),
  ]);

  const progress = computeInternProgress(profile, tasks, submissions);

  return {
    profile,
    tasks,
    submissions,
    progress,
  };
}
