import { apiError, apiSuccess } from '@/lib/api/response';
import { getCurrentSession } from '@/lib/auth/session';
import { getSubmissionById } from '@/lib/queries/submission-by-id';
import { createClient } from '@/lib/supabase/server';
import { validateSubmissionPayload } from '@/lib/validators/submission';
import { isValidUuid } from '@/lib/validators/uuid';
import type { Submission } from '@/types/database';

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getCurrentSession();
  if (!session?.profile) {
    return apiError('Unauthorized', 401);
  }

  const { id } = await context.params;
  if (!isValidUuid(id)) {
    return apiError('Invalid submission ID.', 400);
  }

  const submission = await getSubmissionById(id);
  if (!submission) {
    return apiError('Submission not found.', 404);
  }

  const isOwner = submission.intern_id === session.profile.id;
  if (!isOwner && session.profile.role !== 'reviewer') {
    return apiError('Forbidden', 403);
  }

  return apiSuccess(submission);
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getCurrentSession();
  if (!session?.profile) {
    return apiError('Unauthorized', 401);
  }

  const { id } = await context.params;
  if (!isValidUuid(id)) {
    return apiError('Invalid submission ID.', 400);
  }

  const existing = await getSubmissionById(id);
  if (!existing) {
    return apiError('Submission not found.', 404);
  }

  if (existing.intern_id !== session.profile.id) {
    return apiError('You can only edit your own submissions.', 403);
  }

  if (existing.status === 'approved') {
    return apiError('Approved submissions cannot be edited.', 409);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return apiError('Invalid JSON payload.', 400);
  }

  const merged = {
    ...(body as Record<string, unknown>),
    task_id: existing.task_id,
  };
  const parsed = validateSubmissionPayload(merged);
  if (!parsed.valid) {
    return apiError(parsed.error, 400);
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from('submissions')
    .update({
      live_url: parsed.data.live_url,
      repo_url: parsed.data.repo_url,
      notes: parsed.data.notes ?? '',
      status: 'pending',
      reviewer_feedback: '',
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select('*')
    .single<Submission>();

  if (error || !data) {
    return apiError(error?.message ?? 'Failed to update submission.', 500);
  }

  return apiSuccess(data);
}
