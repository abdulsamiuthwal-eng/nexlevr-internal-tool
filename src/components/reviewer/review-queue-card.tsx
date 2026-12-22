'use client';

import { useState } from 'react';
import { ChevronDown, MessageSquareQuote } from 'lucide-react';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/dashboard/status-badge';
import { SubmissionMeta } from '@/components/dashboard/submission-meta';
import { cn } from '@/lib/utils/cn';
import type { SubmissionWithDetails } from '@/types/database';
import { ReviewActionForm } from './review-action-form';

const RAIL_COLORS = {
  approved: 'bg-emerald-500',
  pending: 'bg-amber-400',
  needs_revision: 'bg-rose-500',
} as const;

export function ReviewQueueCard({
  submission,
}: {
  submission: SubmissionWithDetails;
}) {
  const [expanded, setExpanded] = useState(submission.status === 'pending');
  const internName = submission.intern?.full_name ?? 'Unknown Intern';
  const internEmail = submission.intern?.email ?? '';
  const internTrack = submission.intern?.track ?? '';

  return (
    <article className="relative overflow-hidden rounded-[22px] border border-[var(--border-subtle)] bg-[var(--paper)]/85 p-5 pl-6 backdrop-blur-xl transition-all duration-200 hover:border-[var(--accent-ring)] hover:shadow-[var(--card-shadow)]">
      <span
        aria-hidden="true"
        className={cn(
          'absolute bottom-4 left-0 top-4 w-1 rounded-r-full',
          RAIL_COLORS[submission.status]
        )}
      />

      <div className="space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <Avatar
              name={internName}
              role="intern"
              avatarUrl={submission.intern?.avatar_url}
              className="h-11 w-11 text-xs"
            />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-sm font-bold text-[var(--ink)]">
                  {internName}
                </h3>
                {submission.task ? (
                  <Badge className="text-[10px]">
                    Quest {submission.task.order_index} · +{submission.task.xp} XP
                  </Badge>
                ) : null}
              </div>
              <p className="truncate text-xs text-[var(--ink-muted)]">
                {submission.task?.title ?? 'Quest Submission'}
                {internEmail ? ` · ${internEmail}` : ''}
              </p>
              {internTrack ? (
                <p className="mt-0.5 text-[11px] font-medium text-[var(--ink-soft)]">
                  {internTrack}
                </p>
              ) : null}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <StatusBadge status={submission.status} />
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setExpanded((prev) => !prev)}
            >
              <span>{expanded ? 'Hide Review' : 'Evaluate'}</span>
              <ChevronDown
                className={cn(
                  'h-4 w-4 transition-transform duration-200',
                  expanded && 'rotate-180'
                )}
              />
            </Button>
          </div>
        </div>

        <SubmissionMeta
          liveUrl={submission.live_url}
          repoUrl={submission.repo_url}
          updatedAt={submission.updated_at}
        />

        {submission.notes ? (
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)]/70 p-3 text-xs leading-relaxed text-[var(--ink-muted)]">
            <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--ink-soft)]">
              Intern Notes
            </p>
            <p>{submission.notes}</p>
          </div>
        ) : null}

        {!expanded && submission.reviewer_feedback ? (
          <div
            className="rounded-xl border p-3 text-xs"
            style={{
              background: 'var(--win-box-bg)',
              borderColor: 'var(--win-box-border)',
            }}
          >
            <p className="flex items-center gap-1.5 font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
              <MessageSquareQuote className="h-3.5 w-3.5" />
              <span>Your Feedback</span>
            </p>
            <p className="mt-1 text-[var(--ink)]">{submission.reviewer_feedback}</p>
          </div>
        ) : null}

        {expanded ? (
          <ReviewActionForm
            submissionId={submission.id}
            initialFeedback={submission.reviewer_feedback}
            currentStatus={submission.status}
          />
        ) : null}
      </div>
    </article>
  );
}
