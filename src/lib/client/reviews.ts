import type { ReviewPayload } from '@/lib/validators/review';
import type { Submission } from '@/types/database';

interface ApiEnvelope<T> {
  ok: boolean;
  data?: T;
  error?: string;
}

export async function submitReviewDecision(
  submissionId: string,
  payload: ReviewPayload
): Promise<ApiEnvelope<Submission>> {
  const response = await fetch(`/api/submissions/${submissionId}/review`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  return (await response.json()) as ApiEnvelope<Submission>;
}
