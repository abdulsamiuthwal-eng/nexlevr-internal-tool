import { apiError, apiSuccess } from '@/lib/api/response';
import { getCurrentSession } from '@/lib/auth/session';
import { createClient } from '@/lib/supabase/server';
import { isValidHttpUrl } from '@/lib/validators/url';
import type { Profile } from '@/types/database';

function sanitizeOptionalUrl(
  value: unknown,
  label: string
): { ok: true; value: string } | { ok: false; error: string } {
  if (typeof value !== 'string') return { ok: true, value: '' };
  const trimmed = value.trim();
  if (!trimmed) return { ok: true, value: '' };
  if (!isValidHttpUrl(trimmed)) {
    return { ok: false, error: `Please enter a valid http/https ${label}.` };
  }
  return { ok: true, value: trimmed };
}

export async function GET() {
  const session = await getCurrentSession();
  if (!session?.profile) {
    return apiError('Unauthorized', 401);
  }
  return apiSuccess(session.profile);
}

export async function PATCH(request: Request) {
  const session = await getCurrentSession();
  if (!session?.profile) {
    return apiError('Unauthorized', 401);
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
  const body = rawBody as Record<string, unknown>;

  const updates: Partial<Profile> = {};

  if ('full_name' in body) {
    const name = typeof body.full_name === 'string' ? body.full_name.trim() : '';
    if (name.length < 2) {
      return apiError('Full name must be at least 2 characters.', 400);
    }
    updates.full_name = name.slice(0, 80);
  }

  if ('bio' in body) {
    updates.bio =
      typeof body.bio === 'string' ? body.bio.trim().slice(0, 300) : '';
  }

  if ('avatar_url' in body) {
    const res = sanitizeOptionalUrl(body.avatar_url, 'Avatar URL');
    if (!res.ok) return apiError(res.error, 400);
    updates.avatar_url = res.value;
  }

  if ('github_url' in body) {
    const res = sanitizeOptionalUrl(body.github_url, 'GitHub URL');
    if (!res.ok) return apiError(res.error, 400);
    updates.github_url = res.value;
  }

  if ('linkedin_url' in body) {
    const res = sanitizeOptionalUrl(body.linkedin_url, 'LinkedIn URL');
    if (!res.ok) return apiError(res.error, 400);
    updates.linkedin_url = res.value;
  }

  if ('portfolio_url' in body) {
    const res = sanitizeOptionalUrl(body.portfolio_url, 'Portfolio URL');
    if (!res.ok) return apiError(res.error, 400);
    updates.portfolio_url = res.value;
  }

  if (typeof body.email_notifications === 'boolean') {
    updates.email_notifications = body.email_notifications;
  }

  if (typeof body.review_alerts === 'boolean') {
    updates.review_alerts = body.review_alerts;
  }

  if (typeof body.public_profile === 'boolean') {
    updates.public_profile = body.public_profile;
  }

  if (Object.keys(updates).length === 0) {
    return apiError('No valid fields provided to update.', 400);
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', session.profile.id)
    .select('*')
    .single<Profile>();

  if (error || !data) {
    return apiError(error?.message ?? 'Failed to update profile.', 500);
  }

  return apiSuccess(data);
}
