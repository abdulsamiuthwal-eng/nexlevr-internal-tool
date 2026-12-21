import type { QuestFilter, SubmissionWithDetails, Task } from '@/types/database';
import { isTaskUnlocked } from './progression';

export function filterQuests(
  tasks: Task[],
  submissionByTask: Map<string, SubmissionWithDetails>,
  filter: QuestFilter
): Task[] {
  if (filter === 'all') return tasks;

  return tasks.filter((task) => {
    const sub = submissionByTask.get(task.id);
    if (filter === 'submitted') {
      return Boolean(sub);
    }
    const unlocked = isTaskUnlocked(task, tasks, submissionByTask);
    return unlocked && sub?.status !== 'approved';
  });
}

export function getQuestFilterCounts(
  tasks: Task[],
  submissionByTask: Map<string, SubmissionWithDetails>
): Record<QuestFilter, number> {
  return {
    all: tasks.length,
    active: filterQuests(tasks, submissionByTask, 'active').length,
    submitted: filterQuests(tasks, submissionByTask, 'submitted').length,
  };
}
