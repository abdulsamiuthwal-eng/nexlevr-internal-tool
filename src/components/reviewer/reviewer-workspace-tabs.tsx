'use client';

import { useState } from 'react';
import { ClipboardCheck, ShieldOff, Users } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import type {
  InternProgress,
  KickedEmail,
  SubmissionWithDetails,
} from '@/types/database';
import { InternRosterSection } from './intern-roster-section';
import { KickedInternsSection } from './kicked-interns-section';
import { ReviewQueueSection } from './review-queue-section';

type ReviewerTab = 'queue' | 'interns' | 'kicked';

export function ReviewerWorkspaceTabs({
  submissions,
  internProgressList,
  kickedEmails,
}: {
  submissions: SubmissionWithDetails[];
  internProgressList: InternProgress[];
  kickedEmails: KickedEmail[];
}) {
  const [tab, setTab] = useState<ReviewerTab>('queue');
  const pendingCount = submissions.filter((s) => s.status === 'pending').length;
  const activeIndex = tab === 'queue' ? 0 : tab === 'interns' ? 1 : 2;

  return (
    <div className="space-y-6">
      <div
        role="tablist"
        aria-label="Reviewer sections"
        className="relative grid w-full grid-cols-3 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] p-1 backdrop-blur-xl sm:inline-grid sm:w-auto sm:p-1.5"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1.5 left-1.5 top-1.5 w-[calc((100%-12px)/3)] rounded-full bg-[var(--cta-bg)] shadow-[0_6px_20px_-6px_var(--accent-glow)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transform: `translateX(${activeIndex * 100}%)`,
          }}
        />
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'queue'}
          onClick={() => setTab('queue')}
          className={cn(
            'relative z-10 inline-flex items-center justify-center gap-1.5 rounded-full px-2 py-2 text-xs font-bold transition-colors duration-200 sm:gap-2 sm:px-4 sm:text-sm',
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
            'relative z-10 inline-flex items-center justify-center gap-1.5 rounded-full px-2 py-2 text-xs font-bold transition-colors duration-200 sm:gap-2 sm:px-4 sm:text-sm',
            tab === 'interns'
              ? 'text-[var(--cta-text)]'
              : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
          )}
        >
          <Users className="h-4 w-4" />
          <span>Active Interns</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={tab === 'kicked'}
          onClick={() => setTab('kicked')}
          className={cn(
            'relative z-10 inline-flex items-center justify-center gap-1.5 rounded-full px-2 py-2 text-xs font-bold transition-colors duration-200 sm:gap-2 sm:px-4 sm:text-sm',
            tab === 'kicked'
              ? 'text-[var(--cta-text)]'
              : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
          )}
        >
          <ShieldOff className="h-4 w-4" />
          <span>Removed</span>
          {kickedEmails.length > 0 ? (
            <span className="rounded-full bg-rose-500 px-1.5 py-0.5 text-[10px] text-white">
              {kickedEmails.length}
            </span>
          ) : null}
        </button>
      </div>

      <section key={tab} className="animate-tab-panel">
        {tab === 'queue' ? (
          <ReviewQueueSection submissions={submissions} />
        ) : tab === 'interns' ? (
          <InternRosterSection internProgressList={internProgressList} />
        ) : (
          <KickedInternsSection kickedEmails={kickedEmails} />
        )}
      </section>
    </div>
  );
}
