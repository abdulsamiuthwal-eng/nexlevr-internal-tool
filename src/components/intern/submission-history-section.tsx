import { Inbox } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { EmptyState } from '@/components/ui/empty-state';
import { StatusBadge } from '@/components/dashboard/status-badge';
import { SubmissionMeta } from '@/components/dashboard/submission-meta';
import type { SubmissionWithDetails } from '@/types/database';

const RAIL_COLORS = {
  approved: 'bg-emerald-500',
  pending: 'bg-amber-400',
  needs_revision: 'bg-rose-500',
} as const;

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
      <CardHeader className="flex flex-row items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
            Activity Log
          </p>
          <CardTitle className="mt-1">Submission History</CardTitle>
        </div>
        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface-tint)] px-3 py-1 text-xs font-bold text-[var(--ink-muted)]">
          {submissions.length} {submissions.length === 1 ? 'item' : 'items'}
        </span>
      </CardHeader>
      <CardContent className="space-y-3">
        {submissions.map((sub) => (
          <div
            key={sub.id}
            className="group relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--paper)]/90 p-4 pl-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-ring)] hover:shadow-[var(--card-shadow)]"
          >
            <span
              aria-hidden="true"
              className={`absolute bottom-3 left-0 top-3 w-1 rounded-r-full ${RAIL_COLORS[sub.status]}`}
            />

            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-bold tracking-[-0.01em] text-[var(--ink)]">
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
                  <p className="mt-1 text-[var(--ink)]">
                    {sub.reviewer_feedback}
                  </p>
                </div>
              ) : null}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
