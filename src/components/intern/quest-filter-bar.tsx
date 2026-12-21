'use client';

import { cn } from '@/lib/utils/cn';
import type { QuestFilter } from '@/types/database';

const FILTER_OPTIONS: { value: QuestFilter; label: string }[] = [
  { value: 'all', label: 'All Quests' },
  { value: 'active', label: 'Active' },
  { value: 'submitted', label: 'Submitted' },
];

export function QuestFilterBar({
  value,
  onChange,
  counts,
}: {
  value: QuestFilter;
  onChange: (next: QuestFilter) => void;
  counts: Record<QuestFilter, number>;
}) {
  return (
    <div
      role="tablist"
      aria-label="Filter quests"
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
