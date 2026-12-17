import { createClient } from '@/lib/supabase/server';
import { apiError, apiSuccess } from '@/lib/api/response';

export async function GET() {
  try {
    const supabase = await createClient();
    const { error } = await supabase.from('tasks').select('id').limit(1);

    if (error) {
      return apiError(`Database check failed: ${error.message}`, 500);
    }

    return apiSuccess({
      status: 'healthy',
      database: 'connected',
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return apiError(message, 500);
  }
}
