import type { SubmissionWithDetails, Task } from '@/types/database';

export function isTaskUnlocked(
  task: Task,
  tasks: Task[],
  submissionByTaskId: Map<string, SubmissionWithDetails>
): boolean {
  if (task.order_index <= 1) {
    return true;
  }

  const previousTask = tasks.find((t) => t.order_index === task.order_index - 1);
  if (!previousTask) {
    return true;
  }

  const previousSubmission = submissionByTaskId.get(previousTask.id);
  return previousSubmission?.status === 'approved';
}

export function getActiveTaskId(
  tasks: Task[],
  submissionByTaskId: Map<string, SubmissionWithDetails>
): string | null {
  for (const task of tasks) {
    const unlocked = isTaskUnlocked(task, tasks, submissionByTaskId);
    const sub = submissionByTaskId.get(task.id);
    if (unlocked && sub?.status !== 'approved') {
      return task.id;
    }
  }
  return null;
}
