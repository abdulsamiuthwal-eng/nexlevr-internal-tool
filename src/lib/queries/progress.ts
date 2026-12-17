import type { InternProgress, Profile, Submission, Task } from '@/types/database';

export function computeInternProgress(
  intern: Profile,
  tasks: Task[],
  submissions: Submission[]
): InternProgress {
  const taskMap = new Map(tasks.map((t) => [t.id, t]));
  const totalTasks = tasks.length;
  const totalXp = tasks.reduce((sum, t) => sum + t.xp, 0);

  let approvedCount = 0;
  let pendingCount = 0;
  let needsRevisionCount = 0;
  let earnedXp = 0;

  for (const sub of submissions) {
    if (sub.intern_id !== intern.id) continue;

    if (sub.status === 'approved') {
      approvedCount += 1;
      earnedXp += taskMap.get(sub.task_id)?.xp ?? 0;
    } else if (sub.status === 'pending') {
      pendingCount += 1;
    } else if (sub.status === 'needs_revision') {
      needsRevisionCount += 1;
    }
  }

  const completionPercent =
    totalTasks > 0 ? Math.round((approvedCount / totalTasks) * 100) : 0;

  return {
    intern,
    totalTasks,
    approvedCount,
    pendingCount,
    needsRevisionCount,
    earnedXp,
    totalXp,
    completionPercent,
  };
}
