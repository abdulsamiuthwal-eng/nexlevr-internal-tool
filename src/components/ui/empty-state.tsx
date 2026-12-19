import type { LucideIcon } from 'lucide-react';
import { Card, CardContent } from './card';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}: EmptyStateProps) {
  return (
    <Card>
      <CardContent className="flex flex-col items-center justify-center py-12 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-tint)] text-[var(--accent)]">
          <Icon className="h-6 w-6" />
        </div>
        <h3 className="mt-4 text-lg font-bold tracking-[-0.02em] text-[var(--ink)]">
          {title}
        </h3>
        <p className="mt-1 max-w-md text-sm text-[var(--ink-muted)]">
          {description}
        </p>
        {action ? <div className="mt-5">{action}</div> : null}
      </CardContent>
    </Card>
  );
}
