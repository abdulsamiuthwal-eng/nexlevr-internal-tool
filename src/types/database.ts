export type UserRole = 'intern' | 'reviewer';

export type SubmissionStatus = 'pending' | 'approved' | 'needs_revision';

export interface Profile {
  id: string;
  full_name: string;
  email: string;
  role: UserRole;
  track: string;
  created_at: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  xp: number;
  order_index: number;
  created_at: string;
}

export interface Submission {
  id: string;
  intern_id: string;
  task_id: string;
  live_url: string;
  repo_url: string;
  notes: string;
  status: SubmissionStatus;
  reviewer_feedback: string;
  reviewed_by: string | null;
  created_at: string;
  updated_at: string;
}
