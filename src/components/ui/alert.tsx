import * as React from 'react';

type AlertVariant = 'error' | 'success' | 'info';

const ALERT_STYLES: Record<AlertVariant, string> = {
  error:
    'border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300',
  success:
    'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  info:
    'border-[var(--border-subtle)] bg-[var(--surface-tint)] text-[var(--ink)]',
};

export function Alert({
  variant = 'info',
  children,
}: {
  variant?: AlertVariant;
  children: React.ReactNode;
}) {
  return (
    <div
      role="alert"
      className={`rounded-xl border px-3.5 py-2.5 text-sm font-medium ${ALERT_STYLES[variant]}`}
    >
      {children}
    </div>
  );
}
