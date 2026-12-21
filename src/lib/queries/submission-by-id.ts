import { createClient } from '@/lib/supabase/server';
import type { SubmissionWithDetails } from '@/types/database';

export async function getSubmissionById(
  id: string
): Promise<SubmissionWithDetails | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('submissions')
    .select(
      '*, task:tasks(id, title, xp, order_index), intern:profiles!submissions_intern_id_fkey(id, full_name, email, track)'
    )
    .eq('id', id)
    .single<SubmissionWithDetails>();

  if (error) return null;
  return data;
}
