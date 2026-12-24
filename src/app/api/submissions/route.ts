import { apiError, apiSuccess } from '@/lib/api/response';
import { getCurrentSession } from '@/lib/auth/session';
import {
  getAllSubmissionsForReviewer,
  getSubmissionsByIntern,
} from '@/lib/queries/submissions';
import { getAllTasks, getTaskById } from '@/lib/queries/tasks';
import { isTaskUnlocked } from '@/lib/quests/progression';
import { mapSubmissionsByTaskId } from '@/lib/quests/submission-map';
import { createClient } from '@/lib/supabase/server';
import { validateSubmissionPayload } from '@/lib/validators/submission';
import { isValidUuid } from '@/lib/validators/uuid';
import type { Submission } from '@/types/database';

export async function GET() {
  const session = await getCurrentSession();
  if (!session?.profile) {
    return apiError('Unauthorized', 401);
  }

  const submissions =
    session.profile.role === 'reviewer'
      ? await getAllSubmissionsForReviewer()
      : await getSubmissionsByIntern(session.profile.id);

  return apiSuccess(submissions);
}

export async function POST(request: Request) {
  const session = await getCurrentSession();
  if (!session?.profile) {
    return apiError('Unauthorized', 401);
  }

  if (session.profile.role !== 'intern') {
    return apiError('Only interns can submit quests.', 403);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return apiError('Invalid JSON payload.', 400);
  }

  const parsed = validateSubmissionPayload(body);
  if (!parsed.valid) {
    return apiError(parsed.error, 400);
  }

  if (!isValidUuid(parsed.data.task_id)) {
    return apiError('Invalid task_id format.', 400);
  }

  const task = await getTaskById(parsed.data.task_id);
  if (!task) {
    return apiError('Quest not found.', 404);
  }

  const [allTasks, internSubmissions] = await Promise.all([
    getAllTasks(),
    getSubmissionsByIntern(session.profile.id),
  ]);
  const submissionMap = mapSubmissionsByTaskId(internSubmissions);
  if (!isTaskUnlocked(task, allTasks, submissionMap)) {
    return apiError('Previous quest must be approved before submitting this quest.', 403);
  }

  const supabase = await createClient();
  const { data: existing } = await supabase
    .from('submissions')
    .select('id, status')
    .eq('intern_id', session.profile.id)
    .eq('task_id', task.id)
    .maybeSingle<{ id: string; status: Submission['status'] }>();

  if (existing?.status === 'approved') {
    return apiError('Approved submissions cannot be modified.', 409);
  }

  if (existing) {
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
      .eq('id', existing.id)
      .select('*')
      .single<Submission>();

    if (error || !data) {
      return apiError(error?.message ?? 'Failed to update submission.', 500);
    }

    return apiSuccess(data, 200);
  }

  const { data, error } = await supabase
    .from('submissions')
    .insert({
      intern_id: session.profile.id,
      task_id: task.id,
      live_url: parsed.data.live_url,
      repo_url: parsed.data.repo_url,
      notes: parsed.data.notes ?? '',
      status: 'pending',
    })
    .select('*')
    .single<Submission>();

  if (error || !data) {
    return apiError(error?.message ?? 'Failed to create submission.', 500);
  }

  return apiSuccess(data, 201);
}
