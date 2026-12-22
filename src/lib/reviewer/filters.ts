import type {
  InternProgress,
  ReviewQueueFilter,
  SubmissionWithDetails,
} from '@/types/database';
import { parseTrackLabel } from '@/lib/tracks';

export function filterInternProgressList(
  list: InternProgress[],
  query: string,
  trackFilter: string
): InternProgress[] {
  const q = query.trim().toLowerCase();

  return list.filter((entry) => {
    const matchesTrack =
      trackFilter === 'all' ||
      parseTrackLabel(entry.intern.track).name === trackFilter;

    if (!matchesTrack) return false;
    if (!q) return true;

    return (
      entry.intern.full_name.toLowerCase().includes(q) ||
      entry.intern.email.toLowerCase().includes(q) ||
      entry.intern.track.toLowerCase().includes(q)
    );
  });
}

export function filterSubmissionsForReviewer(
  submissions: SubmissionWithDetails[],
  statusFilter: ReviewQueueFilter,
  query: string
): SubmissionWithDetails[] {
  const q = query.trim().toLowerCase();

  return submissions.filter((sub) => {
    if (statusFilter !== 'all' && sub.status !== statusFilter) {
      return false;
    }
    if (!q) return true;

    return (
      (sub.intern?.full_name ?? '').toLowerCase().includes(q) ||
      (sub.intern?.email ?? '').toLowerCase().includes(q) ||
      (sub.intern?.track ?? '').toLowerCase().includes(q) ||
      (sub.task?.title ?? '').toLowerCase().includes(q)
    );
  });
}

export function getActiveTrackNames(list: InternProgress[]): string[] {
  const names = new Set<string>();
  for (const item of list) {
    names.add(parseTrackLabel(item.intern.track).name);
  }
  return Array.from(names).sort((a, b) => a.localeCompare(b));
}
