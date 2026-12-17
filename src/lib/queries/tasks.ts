import { createClient } from '@/lib/supabase/server';
import type { Task } from '@/types/database';

export async function getAllTasks(): Promise<Task[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .order('order_index', { ascending: true })
    .returns<Task[]>();

  if (error || !data) return [];
  return data;
}

export async function getTaskById(id: string): Promise<Task | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .eq('id', id)
    .single<Task>();

  if (error) return null;
  return data;
}
