import type { SubmissionStatus } from '@/types/database';

export const APP_NAME = 'Nexlevr Internal Tool';
export const DEFAULT_TRACK = 'AI-Native Full Stack (Advanced)';
export const MAX_SUBMISSION_NOTES_LENGTH = 1000;

export const SUBMISSION_STATUS_META: Record<
  SubmissionStatus,
  { label: string; badgeClass: string }
> = {
  pending: {
    label: 'Pending Review',
    badgeClass: 'bg-amber-100 text-amber-800 border-amber-200',
  },
  approved: {
    label: 'Approved',
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  },
  needs_revision: {
    label: 'Needs Revision',
    badgeClass: 'bg-rose-100 text-rose-800 border-rose-200',
  },
};
