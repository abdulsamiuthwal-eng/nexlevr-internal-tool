import type { LucideIcon } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  helper?: string;
}

export function StatCard({ icon: Icon, label, value, helper }: StatCardProps) {
  return (
    <Card className="hover:-translate-y-0.5 hover:border-[var(--accent-ring)]">
      <CardContent className="flex items-start justify-between gap-4 p-5 sm:p-6">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--ink-soft)]">
            {label}
          </p>
          <p className="mt-2 text-3xl font-bold tracking-[-0.03em] text-[var(--ink)]">
            {value}
          </p>
          {helper ? (
            <p className="mt-1 text-xs text-[var(--ink-muted)]">{helper}</p>
          ) : null}
        </div>
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-tint)] text-[var(--accent)]">
          <Icon className="h-5 w-5" />
        </div>
      </CardContent>
    </Card>
  );
}
