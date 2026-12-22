'use client';

import { cn } from '@/lib/utils/cn';
import type { ReviewQueueFilter } from '@/types/database';

const FILTER_OPTIONS: { value: ReviewQueueFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'pending', label: 'Pending' },
  { value: 'approved', label: 'Approved' },
  { value: 'needs_revision', label: 'Needs Revision' },
];

export function ReviewFilterBar({
  value,
  onChange,
  counts,
}: {
  value: ReviewQueueFilter;
  onChange: (next: ReviewQueueFilter) => void;
  counts: Record<ReviewQueueFilter, number>;
}) {
  return (
    <div
      role="tablist"
      aria-label="Filter submission queue"
      className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-tint)] p-1.5"
    >
      {FILTER_OPTIONS.map((option) => {
        const active = value === option.value;
        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(option.value)}
            className={cn(
              'inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold transition-all duration-150',
              active
                ? 'bg-[var(--cta-bg)] text-[var(--cta-text)] shadow-sm'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
            )}
          >
            <span>{option.label}</span>
            <span
              className={cn(
                'rounded-full px-1.5 py-0.5 text-[10px]',
                active ? 'bg-white/20' : 'bg-[var(--surface-tint-hover)]'
              )}
            >
              {counts[option.value]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
