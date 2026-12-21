import type { Submission } from '@/types/database';

export interface SubmitQuestInput {
  task_id: string;
  live_url: string;
  repo_url: string;
  notes: string;
}

interface ApiEnvelope<T> {
  ok: boolean;
  data?: T;
  error?: string;
}

export async function submitQuest(
  input: SubmitQuestInput
): Promise<ApiEnvelope<Submission>> {
  const response = await fetch('/api/submissions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });

  return (await response.json()) as ApiEnvelope<Submission>;
}

export async function updateSubmission(
  submissionId: string,
  input: Omit<SubmitQuestInput, 'task_id'>
): Promise<ApiEnvelope<Submission>> {
  const response = await fetch(`/api/submissions/${submissionId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });

  return (await response.json()) as ApiEnvelope<Submission>;
}
