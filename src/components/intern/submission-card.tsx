import { Pencil } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SubmissionMeta } from '@/components/dashboard/submission-meta';
import type { SubmissionWithDetails } from '@/types/database';
import { FeedbackBanner } from './feedback-banner';
import { SharePostButton } from './share-post-button';

interface SubmissionCardProps {
  taskTitle: string;
  submission: SubmissionWithDetails;
  onEdit: () => void;
}

export function SubmissionCard({
  taskTitle,
  submission,
  onEdit,
}: SubmissionCardProps) {
  const canEdit = submission.status !== 'approved';

  return (
    <div className="space-y-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)]/80 p-4">
      <SubmissionMeta
        liveUrl={submission.live_url}
        repoUrl={submission.repo_url}
        updatedAt={submission.updated_at}
      />

      {submission.notes ? (
        <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
          {submission.notes}
        </p>
      ) : null}

      <FeedbackBanner
        status={submission.status}
        feedback={submission.reviewer_feedback}
      />

      <div className="flex flex-wrap items-center gap-2 pt-1">
        {canEdit ? (
          <Button type="button" variant="outline" size="sm" onClick={onEdit}>
            <Pencil className="h-3.5 w-3.5" />
            <span>
              {submission.status === 'needs_revision'
                ? 'Revise & Resubmit'
                : 'Edit Submission'}
            </span>
          </Button>
        ) : null}

        <SharePostButton
          taskTitle={taskTitle}
          liveUrl={submission.live_url}
          repoUrl={submission.repo_url}
        />
      </div>
    </div>
  );
}
