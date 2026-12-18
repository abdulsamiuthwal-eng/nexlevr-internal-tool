import { apiError, apiSuccess } from '@/lib/api/response';
import { DEMO_ACCOUNTS } from '@/lib/auth/demo';
import { createClient } from '@/lib/supabase/server';
import type { UserRole } from '@/types/database';

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { role?: UserRole };
    const demoAccount = DEMO_ACCOUNTS.find((acc) => acc.role === body.role);

    if (!demoAccount) {
      return apiError('Invalid demo role requested.', 400);
    }

    const supabase = await createClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email: demoAccount.email,
      password: demoAccount.password,
    });

    if (error || !data.user) {
      return apiError(
        error?.message ?? 'Demo account is not configured in Supabase Auth.',
        401
      );
    }

    const redirectTo =
      demoAccount.role === 'reviewer' ? '/reviewer' : '/intern';

    return apiSuccess({
      role: demoAccount.role,
      redirectTo,
    });
  } catch {
    return apiError('Unable to process demo sign-in request.', 500);
  }
}
