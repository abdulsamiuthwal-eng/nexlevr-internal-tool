import * as React from 'react';
import { cn } from '@/lib/utils/cn';

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export function Textarea({
  id,
  label,
  error,
  className,
  ...props
}: TextareaProps) {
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
      <textarea
        id={id}
        className={cn(
          'min-h-[96px] w-full resize-y rounded-xl border bg-[var(--paper)] px-4 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-soft)] transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-offset-[var(--surface)]',
          error
            ? 'border-rose-500 focus:ring-rose-500'
            : 'border-[var(--border-subtle)] focus:border-[var(--accent)] focus:ring-[var(--accent-ring)]',
          className
        )}
        {...props}
      />
      {error ? <p className="text-xs font-medium text-rose-500">{error}</p> : null}
    </div>
  );
}
