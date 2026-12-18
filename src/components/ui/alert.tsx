import * as React from 'react';

type AlertVariant = 'error' | 'success' | 'info';

const ALERT_STYLES: Record<AlertVariant, string> = {
  error: 'border-rose-200 bg-rose-50 text-rose-800',
  success: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  info: 'border-zinc-200 bg-zinc-50 text-zinc-800',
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
      className={`rounded-lg border px-3.5 py-2.5 text-sm ${ALERT_STYLES[variant]}`}
    >
      {children}
    </div>
  );
}
