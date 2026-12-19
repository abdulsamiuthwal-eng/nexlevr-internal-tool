'use client';

import { ArrowUp, Anchor } from 'lucide-react';

export function NexlevrFooter() {
  return (
    <footer className="nexlevr-footer-backdrop relative z-10 mt-16 px-4 pb-8 pt-12 sm:px-8">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col items-start justify-between gap-8 rounded-[28px] border border-[var(--border-subtle)] bg-[var(--surface)]/90 p-8 shadow-[var(--card-shadow)] backdrop-blur sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-lg space-y-4">
            <h2 className="text-2xl font-bold leading-[1.15] tracking-[-0.03em] text-[var(--ink)] sm:text-3xl">
              We turn AI into{' '}
              <span className="text-[var(--accent)]">internal leverage.</span>
            </h2>
            <div className="inline-flex items-center gap-2.5 text-sm font-medium text-[var(--ink-muted)]">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
              </span>
              <span>AI-Native Full Stack · Advanced Track Portal</span>
            </div>
          </div>

          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-tint)] text-[var(--accent)] sm:h-24 sm:w-24">
            <Anchor className="h-10 w-10 sm:h-12 sm:w-12" />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-[13px] font-medium text-[var(--ink-muted)]">
          <p>© 2026 Nexlevr Internal Tool. Built for Quest 1.</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--ink)]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
