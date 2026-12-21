import * as React from 'react';
import { cn } from '@/lib/utils/cn';

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
}

export function Select({
  id,
  label,
  error,
  className,
  children,
  ...props
}: SelectProps) {
  return (
    <div className="space-y-1.5">
      {label ? (
        <label
          htmlFor={id}
          className="block text-xs font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)]"
        >
          {label}
        </label>
      ) : null}
      <select
        id={id}
        className={cn(
          'w-full rounded-xl border bg-[var(--paper)] px-3.5 py-2.5 text-sm text-[var(--ink)] transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-offset-[var(--surface)]',
          error
            ? 'border-rose-500 focus:ring-rose-500'
            : 'border-[var(--border-subtle)] focus:border-[var(--accent)] focus:ring-[var(--accent-ring)]',
          className
        )}
        {...props}
      >
        {children}
      </select>
      {error ? <p className="text-xs font-medium text-rose-500">{error}</p> : null}
    </div>
  );
}
