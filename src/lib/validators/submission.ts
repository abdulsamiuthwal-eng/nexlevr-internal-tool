import { isValidHttpUrl } from './url';

export interface SubmissionPayload {
  task_id: string;
  live_url: string;
  repo_url: string;
  notes?: string;
}

export function validateSubmissionPayload(
  body: unknown
): { valid: true; data: SubmissionPayload } | { valid: false; error: string } {
  if (!body || typeof body !== 'object') {
    return { valid: false, error: 'Request body must be a JSON object.' };
  }

  const { task_id, live_url, repo_url, notes } = body as Record<string, unknown>;

  if (typeof task_id !== 'string' || !task_id.trim()) {
    return { valid: false, error: 'A valid task_id is required.' };
  }

  if (typeof live_url !== 'string' || !isValidHttpUrl(live_url)) {
    return { valid: false, error: 'A valid http/https live_url is required.' };
  }

  if (typeof repo_url !== 'string' || !isValidHttpUrl(repo_url)) {
    return { valid: false, error: 'A valid http/https repo_url is required.' };
  }

  return {
    valid: true,
    data: {
      task_id: task_id.trim(),
      live_url: live_url.trim(),
      repo_url: repo_url.trim(),
      notes: typeof notes === 'string' ? notes.trim().slice(0, 1000) : '',
    },
  };
}
