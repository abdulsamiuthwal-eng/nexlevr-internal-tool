'use client';

import { useState } from 'react';
import { ClipboardCheck, Users } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import type { InternProgress, SubmissionWithDetails } from '@/types/database';
import { InternRosterSection } from './intern-roster-section';
import { ReviewQueueSection } from './review-queue-section';

type ReviewerTab = 'queue' | 'interns';

export function ReviewerWorkspaceTabs({
  submissions,
  internProgressList,
}: {
  submissions: SubmissionWithDetails[];
  internProgressList: InternProgress[];
}) {
  const [tab, setTab] = useState<ReviewerTab>('queue');
  const pendingCount = submissions.filter((s) => s.status === 'pending').length;

  return (
    <div className="space-y-6">
      <div
        role="tablist"
        aria-label="Reviewer sections"
        className="relative inline-grid grid-cols-2 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] p-1.5 backdrop-blur-xl"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1.5 left-1.5 top-1.5 w-[calc(50%-6px)] rounded-full bg-[var(--cta-bg)] shadow-[0_6px_20px_-6px_var(--accent-glow)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transform: `translateX(${tab === 'interns' ? '100%' : '0%'})`,
          }}
        />
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'queue'}
          onClick={() => setTab('queue')}
          className={cn(
            'relative z-10 inline-flex items-center justify-center gap-2 rounded-full px-5 py-2 text-sm font-bold transition-colors duration-200',
            tab === 'queue'
              ? 'text-[var(--cta-text)]'
              : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
          )}
        >
          <ClipboardCheck className="h-4 w-4" />
          <span>Review Queue</span>
          {pendingCount > 0 ? (
            <span className="rounded-full bg-[var(--accent)] px-1.5 py-0.5 text-[10px] text-[var(--accent-contrast)]">
              {pendingCount}
            </span>
          ) : null}
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={tab === 'interns'}
          onClick={() => setTab('interns')}
          className={cn(
            'relative z-10 inline-flex items-center justify-center gap-2 rounded-full px-5 py-2 text-sm font-bold transition-colors duration-200',
            tab === 'interns'
              ? 'text-[var(--cta-text)]'
              : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
          )}
        >
          <Users className="h-4 w-4" />
          <span>Active Interns</span>
        </button>
      </div>

      <section key={tab} className="animate-tab-panel">
        {tab === 'queue' ? (
          <ReviewQueueSection submissions={submissions} />
        ) : (
          <InternRosterSection internProgressList={internProgressList} />
        )}
      </section>
    </div>
  );
}
