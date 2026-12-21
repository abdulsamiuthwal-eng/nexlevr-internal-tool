export type UserRole = 'intern' | 'reviewer';

export type SubmissionStatus = 'pending' | 'approved' | 'needs_revision';

export interface Profile {
  id: string;
  full_name: string;
  email: string;
  role: UserRole;
  track: string;
  avatar_url?: string | null;
  bio?: string | null;
  github_url?: string | null;
  linkedin_url?: string | null;
  portfolio_url?: string | null;
  email_notifications?: boolean;
  review_alerts?: boolean;
  public_profile?: boolean;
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

export interface SubmissionWithDetails extends Submission {
  task?: Pick<Task, 'id' | 'title' | 'xp' | 'order_index'>;
  intern?: Pick<Profile, 'id' | 'full_name' | 'email' | 'track'>;
}

export interface InternProgress {
  intern: Profile;
  totalTasks: number;
  approvedCount: number;
  pendingCount: number;
  needsRevisionCount: number;
  earnedXp: number;
  totalXp: number;
  completionPercent: number;
}

export type QuestFilter = 'all' | 'active' | 'submitted';

export interface InternDashboardData {
  profile: Profile;
  tasks: Task[];
  submissions: SubmissionWithDetails[];
  progress: InternProgress;
}
