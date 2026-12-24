import { apiError, apiSuccess } from '@/lib/api/response';
import { getCurrentSession } from '@/lib/auth/session';
import { getProfileById } from '@/lib/queries/profiles';
import { createClient } from '@/lib/supabase/server';
import { isValidUuid } from '@/lib/validators/uuid';

export async function POST(request: Request) {
  const session = await getCurrentSession();
  if (!session?.profile) {
    return apiError('Unauthorized', 401);
  }
  if (session.profile.role !== 'reviewer') {
    return apiError('Only reviewers can kick interns.', 403);
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return apiError('Invalid JSON payload.', 400);
  }

  if (!rawBody || typeof rawBody !== 'object' || Array.isArray(rawBody)) {
    return apiError('Request body must be a JSON object.', 400);
  }

  const { internId, reason } = rawBody as {
    internId?: string;
    reason?: string;
  };

  if (!internId || !isValidUuid(internId)) {
    return apiError('Valid internId is required.', 400);
  }

  const intern = await getProfileById(internId);
  if (!intern || intern.role !== 'intern') {
    return apiError('Intern not found.', 404);
  }

  const supabase = await createClient();
  const cleanReason = typeof reason === 'string' ? reason.trim().slice(0, 300) : '';

  const { error: kickError } = await supabase.from('kicked_emails').upsert(
    {
      email: intern.email.toLowerCase(),
      full_name: intern.full_name,
      track: intern.track,
      reason: cleanReason,
      kicked_by: session.profile.id,
      kicked_at: new Date().toISOString(),
    },
    { onConflict: 'email' }
  );

  if (kickError) {
    return apiError(kickError.message, 500);
  }

  const { error: profileError } = await supabase
    .from('profiles')
    .update({ is_kicked: true })
    .eq('id', intern.id);

  if (profileError) {
    return apiError(profileError.message, 500);
  }

  return apiSuccess({ kicked: true, email: intern.email });
}

export async function DELETE(request: Request) {
  const session = await getCurrentSession();
  if (!session?.profile) {
    return apiError('Unauthorized', 401);
  }
  if (session.profile.role !== 'reviewer') {
    return apiError('Only reviewers can reinstate interns.', 403);
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return apiError('Invalid JSON payload.', 400);
  }

  if (!rawBody || typeof rawBody !== 'object' || Array.isArray(rawBody)) {
    return apiError('Request body must be a JSON object.', 400);
  }

  const email =
    typeof (rawBody as { email?: unknown }).email === 'string'
      ? (rawBody as { email: string }).email.trim().toLowerCase()
      : '';

  if (!email) {
    return apiError('Email is required.', 400);
  }

  const supabase = await createClient();

  const { error: delError } = await supabase
    .from('kicked_emails')
    .delete()
    .ilike('email', email);

  if (delError) {
    return apiError(delError.message, 500);
  }

  await supabase
    .from('profiles')
    .update({ is_kicked: false })
    .ilike('email', email);

  return apiSuccess({ reinstated: true, email });
}
