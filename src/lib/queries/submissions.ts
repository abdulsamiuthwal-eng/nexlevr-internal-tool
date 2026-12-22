import { createClient } from '@/lib/supabase/server';
import type { SubmissionWithDetails } from '@/types/database';

export async function getSubmissionsByIntern(
  internId: string
): Promise<SubmissionWithDetails[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('submissions')
    .select('*, task:tasks(id, title, xp, order_index)')
    .eq('intern_id', internId)
    .order('updated_at', { ascending: false })
    .returns<SubmissionWithDetails[]>();

  if (error || !data) return [];
  return data;
}

export async function getAllSubmissionsForReviewer(): Promise<
  SubmissionWithDetails[]
> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('submissions')
    .select(
      '*, task:tasks(id, title, xp, order_index), intern:profiles!submissions_intern_id_fkey(id, full_name, email, track, avatar_url, github_url, linkedin_url, portfolio_url, public_profile)'
    )
    .order('updated_at', { ascending: false })
    .returns<SubmissionWithDetails[]>();

  if (error || !data) return [];
  return data;
}
