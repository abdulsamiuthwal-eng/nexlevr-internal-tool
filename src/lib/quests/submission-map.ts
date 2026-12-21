import type { SubmissionWithDetails } from '@/types/database';

export function mapSubmissionsByTaskId(
  submissions: SubmissionWithDetails[]
): Map<string, SubmissionWithDetails> {
  const map = new Map<string, SubmissionWithDetails>();
  for (const sub of submissions) {
    map.set(sub.task_id, sub);
  }
  return map;
}
