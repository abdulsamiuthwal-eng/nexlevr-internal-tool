import { Badge } from '@/components/ui/badge';
import { SUBMISSION_STATUS_META } from '@/lib/constants';
import type { SubmissionStatus } from '@/types/database';

export function StatusBadge({ status }: { status: SubmissionStatus }) {
  const meta = SUBMISSION_STATUS_META[status];
  return <Badge className={meta.badgeClass}>{meta.label}</Badge>;
}
