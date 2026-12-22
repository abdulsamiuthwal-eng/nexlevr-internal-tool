import type { ReviewQueueFilter, SubmissionWithDetails } from '@/types/database';

export function getReviewQueueCounts(
  submissions: SubmissionWithDetails[]
): Record<ReviewQueueFilter, number> {
  const counts: Record<ReviewQueueFilter, number> = {
    all: submissions.length,
    pending: 0,
    approved: 0,
    needs_revision: 0,
  };

  for (const sub of submissions) {
    counts[sub.status] += 1;
  }

  return counts;
}
