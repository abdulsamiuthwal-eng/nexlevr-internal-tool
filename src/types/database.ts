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
  is_kicked?: boolean;
  created_at: string;
}

export interface KickedEmail {
  id: string;
  email: string;
  full_name: string;
  track: string;
  reason: string;
  kicked_by: string | null;
  kicked_at: string;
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
  intern?: Pick<
    Profile,
    | 'id'
    | 'full_name'
    | 'email'
    | 'track'
    | 'avatar_url'
    | 'github_url'
    | 'linkedin_url'
    | 'portfolio_url'
    | 'public_profile'
  >;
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

export type ReviewQueueFilter = 'all' | SubmissionStatus;

export interface ReviewerSummary {
  totalInterns: number;
  totalSubmissions: number;
  pendingCount: number;
  approvedCount: number;
  needsRevisionCount: number;
  reviewedCount: number;
}

export interface ReviewerDashboardData {
  profile: Profile;
  interns: Profile[];
  kickedEmails: KickedEmail[];
  tasks: Task[];
  submissions: SubmissionWithDetails[];
  internProgressList: InternProgress[];
  summary: ReviewerSummary;
}
