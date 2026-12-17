import { apiError, apiSuccess } from '@/lib/api/response';
import { getCurrentSession } from '@/lib/auth/session';
import { getAllTasks } from '@/lib/queries/tasks';

export async function GET() {
  const session = await getCurrentSession();
  if (!session) {
    return apiError('Unauthorized', 401);
  }

  const tasks = await getAllTasks();
  return apiSuccess(tasks);
}
