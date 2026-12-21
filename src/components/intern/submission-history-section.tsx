import { Inbox } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { EmptyState } from '@/components/ui/empty-state';
import { StatusBadge } from '@/components/dashboard/status-badge';
import { SubmissionMeta } from '@/components/dashboard/submission-meta';
import type { SubmissionWithDetails } from '@/types/database';

export function SubmissionHistorySection({
  submissions,
}: {
  submissions: SubmissionWithDetails[];
}) {
  if (submissions.length === 0) {
    return (
      <EmptyState
        icon={Inbox}
        title="No submissions yet"
        description="Once you submit a quest deployment, your links, status updates, and reviewer feedback will appear here."
      />
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Submission History</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {submissions.map((sub) => (
          <div
            key={sub.id}
            className="space-y-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--paper)] p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-bold text-[var(--ink)]">
                {sub.task?.title ?? 'Quest Submission'}
              </p>
              <StatusBadge status={sub.status} />
            </div>

            <SubmissionMeta
              liveUrl={sub.live_url}
              repoUrl={sub.repo_url}
              updatedAt={sub.updated_at}
            />

            {sub.notes ? (
              <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
                {sub.notes}
              </p>
            ) : null}

            {sub.reviewer_feedback ? (
              <div
                className="rounded-xl border p-3 text-xs"
                style={{
                  background: 'var(--win-box-bg)',
                  borderColor: 'var(--win-box-border)',
                }}
              >
                <p className="font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
                  Reviewer Feedback
                </p>
                <p className="mt-1 text-[var(--ink)]">{sub.reviewer_feedback}</p>
              </div>
            ) : null}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
