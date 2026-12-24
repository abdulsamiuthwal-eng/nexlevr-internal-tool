import { apiError, apiSuccess } from '@/lib/api/response';
import { createClient } from '@/lib/supabase/server';

export async function POST(request: Request) {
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
  const { data, error } = await supabase.rpc('is_email_kicked', {
    check_email: email,
  });

  if (error) {
    return apiSuccess({ kicked: false });
  }

  return apiSuccess({ kicked: Boolean(data) });
}
