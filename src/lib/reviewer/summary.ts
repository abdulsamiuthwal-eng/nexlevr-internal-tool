import type { Profile, ReviewerSummary, Submission } from '@/types/database';

export function computeReviewerSummary(
  interns: Profile[],
  submissions: Submission[]
): ReviewerSummary {
  let pendingCount = 0;
  let approvedCount = 0;
  let needsRevisionCount = 0;

  for (const sub of submissions) {
    if (sub.status === 'pending') pendingCount += 1;
    else if (sub.status === 'approved') approvedCount += 1;
    else if (sub.status === 'needs_revision') needsRevisionCount += 1;
  }

  return {
    totalInterns: interns.length,
    totalSubmissions: submissions.length,
    pendingCount,
    approvedCount,
    needsRevisionCount,
    reviewedCount: approvedCount + needsRevisionCount,
  };
}
