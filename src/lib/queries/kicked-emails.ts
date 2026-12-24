import { createClient } from '@/lib/supabase/server';
import type { KickedEmail } from '@/types/database';

export async function getKickedEmails(): Promise<KickedEmail[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('kicked_emails')
    .select('*')
    .order('kicked_at', { ascending: false })
    .returns<KickedEmail[]>();

  if (error || !data) return [];
  return data;
}
