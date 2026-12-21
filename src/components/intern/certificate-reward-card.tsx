import { Award, Lock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils/cn';

interface CertificateRewardCardProps {
  approvedCount: number;
  totalTasks: number;
}

export function CertificateRewardCard({
  approvedCount,
  totalTasks,
}: CertificateRewardCardProps) {
  const unlocked = totalTasks > 0 && approvedCount >= totalTasks;

  return (
    <Card
      className={cn(
        'p-6 sm:p-8',
        unlocked
          ? 'border-[var(--accent-ring)]'
          : 'border-[var(--border-subtle)] bg-[var(--surface-muted)]'
      )}
      style={
        unlocked
          ? {
              background: 'var(--active-quest-bg)',
              boxShadow: 'var(--active-quest-shadow)',
            }
          : undefined
      }
    >
      <CardContent className="flex flex-wrap items-center justify-between gap-6 p-0 sm:p-0">
        <div className="flex items-start gap-4">
          <div
            className={cn(
              'flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl',
              unlocked
                ? 'bg-[var(--accent)] text-[var(--accent-contrast)] shadow-[0_8px_24px_-6px_var(--accent-glow)]'
                : 'border border-[var(--border-subtle)] bg-[var(--surface-tint)] text-[var(--ink-soft)]'
            )}
          >
            {unlocked ? (
              <Award className="h-6 w-6" />
            ) : (
              <Lock className="h-5 w-5" />
            )}
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
              Final Reward
            </p>
            <h3 className="mt-1 text-xl font-bold tracking-[-0.02em] text-[var(--ink)]">
              Nexlevr Certificate
            </h3>
            <p className="mt-1 text-sm text-[var(--ink-muted)]">
              {unlocked
                ? 'All Advanced Track quests are approved. You are eligible to claim your certificate!'
                : `Clear every quest in this track to unlock it (${approvedCount}/${totalTasks} approved).`}
            </p>
          </div>
        </div>

        <Badge className={unlocked ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-transparent' : ''}>
          {unlocked ? 'Unlocked' : 'Locked'}
        </Badge>
      </CardContent>
    </Card>
  );
}
