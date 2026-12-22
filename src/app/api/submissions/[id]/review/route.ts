import { apiError, apiSuccess } from '@/lib/api/response';
import { getCurrentSession } from '@/lib/auth/session';
import { getSubmissionById } from '@/lib/queries/submission-by-id';
import { createClient } from '@/lib/supabase/server';
import { validateReviewPayload } from '@/lib/validators/review';
import { isValidUuid } from '@/lib/validators/uuid';
import type { Submission } from '@/types/database';

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getCurrentSession();
  if (!session?.profile) {
    return apiError('Unauthorized', 401);
  }

  if (session.profile.role !== 'reviewer') {
    return apiError('Only reviewers can evaluate submissions.', 403);
  }

  const { id } = await context.params;
  if (!isValidUuid(id)) {
    return apiError('Invalid submission ID.', 400);
  }

  const existing = await getSubmissionById(id);
  if (!existing) {
    return apiError('Submission not found.', 404);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return apiError('Invalid JSON payload.', 400);
  }

  const parsed = validateReviewPayload(body);
  if (!parsed.valid) {
    return apiError(parsed.error, 400);
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from('submissions')
    .update({
      status: parsed.data.status,
      reviewer_feedback: parsed.data.reviewer_feedback,
      reviewed_by: session.profile.id,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select('*')
    .single<Submission>();

  if (error || !data) {
    return apiError(error?.message ?? 'Failed to save review decision.', 500);
  }

  return apiSuccess(data);
}
