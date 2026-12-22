'use client';

import { useMemo, useState } from 'react';
import { ClipboardCheck, Search, X } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { EmptyState } from '@/components/ui/empty-state';
import { filterSubmissionsForReviewer } from '@/lib/reviewer/filters';
import { getReviewQueueCounts } from '@/lib/reviewer/queue-counts';
import type { ReviewQueueFilter, SubmissionWithDetails } from '@/types/database';
import { ReviewFilterBar } from './review-filter-bar';
import { ReviewQueueCard } from './review-queue-card';

export function ReviewQueueSection({
  submissions,
}: {
  submissions: SubmissionWithDetails[];
}) {
  const [statusFilter, setStatusFilter] = useState<ReviewQueueFilter>('all');
  const [query, setQuery] = useState('');

  const counts = useMemo(
    () => getReviewQueueCounts(submissions),
    [submissions]
  );

  const filtered = useMemo(
    () => filterSubmissionsForReviewer(submissions, statusFilter, query),
    [submissions, statusFilter, query]
  );

  return (
    <Card>
      <CardHeader className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
              Evaluation Queue
            </p>
            <CardTitle className="mt-1">Submitted Quests</CardTitle>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-soft)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search intern, quest, or track..."
              aria-label="Search submissions"
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--paper)] py-2 pl-10 pr-9 text-sm text-[var(--ink)] placeholder:text-[var(--ink-soft)] transition-colors focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-ring)]"
            />
            {query ? (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-[var(--ink-soft)] hover:bg-[var(--surface-tint)] hover:text-[var(--ink)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : null}
          </div>
        </div>

        <ReviewFilterBar
          value={statusFilter}
          onChange={setStatusFilter}
          counts={counts}
        />
      </CardHeader>

      <CardContent>
        {submissions.length === 0 ? (
          <EmptyState
            icon={ClipboardCheck}
            title="No submissions in queue yet"
            description="When interns submit their live deployments and GitHub repos, they will appear here ready for your review."
          />
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={ClipboardCheck}
            title="No matching submissions"
            description="Try switching the status filter or clearing your search query."
          />
        ) : (
          <div className="space-y-4">
            {filtered.map((sub) => (
              <ReviewQueueCard key={sub.id} submission={sub} />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
