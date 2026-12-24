import { createClient } from '@/lib/supabase/server';
import type { Profile } from '@/types/database';

export async function getProfileById(id: string): Promise<Profile | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', id)
    .single<Profile>();

  if (error) return null;
  return data;
}

export async function getAllInterns(): Promise<Profile[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('role', 'intern')
    .neq('is_kicked', true)
    .order('created_at', { ascending: true })
    .returns<Profile[]>();

  if (error || !data) return [];
  return data;
}
