import * as React from 'react';
import { cn } from '@/lib/utils/cn';

export function Badge({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--surface-tint)] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--ink)]',
        className
      )}
    >
      {children}
    </span>
  );
}
