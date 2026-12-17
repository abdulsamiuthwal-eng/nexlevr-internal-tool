import type { SubmissionStatus } from '@/types/database';

const REVIEW_STATUSES: SubmissionStatus[] = ['approved', 'needs_revision'];

export interface ReviewPayload {
  status: 'approved' | 'needs_revision';
  reviewer_feedback: string;
}

export function validateReviewPayload(
  body: unknown
): { valid: true; data: ReviewPayload } | { valid: false; error: string } {
  if (!body || typeof body !== 'object') {
    return { valid: false, error: 'Request body must be a JSON object.' };
  }

  const { status, reviewer_feedback } = body as Record<string, unknown>;

  if (
    typeof status !== 'string' ||
    !REVIEW_STATUSES.includes(status as SubmissionStatus)
  ) {
    return {
      valid: false,
      error: 'Status must be either approved or needs_revision.',
    };
  }

  const feedback =
    typeof reviewer_feedback === 'string' ? reviewer_feedback.trim() : '';

  if (status === 'needs_revision' && !feedback) {
    return {
      valid: false,
      error: 'Feedback is required when requesting revisions.',
    };
  }

  return {
    valid: true,
    data: {
      status: status as 'approved' | 'needs_revision',
      reviewer_feedback: feedback.slice(0, 1000),
    },
  };
}
