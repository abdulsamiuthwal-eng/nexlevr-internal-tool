import { ProgressBar } from '@/components/ui/progress-bar';
import { getRankInfo } from '@/lib/quests/rank';

interface XpProgressCardProps {
  earnedXp: number;
  totalXp: number;
  approvedCount: number;
  totalTasks: number;
  track: string;
}

export function XpProgressCard({
  earnedXp,
  totalXp,
  approvedCount,
  totalTasks,
  track,
}: XpProgressCardProps) {
  const rankInfo = getRankInfo(earnedXp, totalXp);
  const remaining = Math.max(0, totalXp - earnedXp);

  return (
    <div className="space-y-4">
      <div
        className="rounded-[24px] border p-6 backdrop-blur-xl"
        style={{
          background: 'var(--rank-card-bg)',
          color: 'var(--rank-card-text)',
          borderColor: 'var(--rank-card-border)',
          boxShadow: 'var(--rank-card-shadow)',
        }}
      >
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] opacity-65">
          Level {rankInfo.level}
        </p>
        <h2 className="mt-1 text-3xl font-bold tracking-[-0.03em]">
          {rankInfo.title}
        </h2>
        <p className="mt-1 text-sm font-bold opacity-85">{earnedXp} XP</p>

        <div className="mt-5">
          <ProgressBar
            value={earnedXp}
            max={totalXp > 0 ? totalXp : 1}
            label={`${approvedCount} / ${totalTasks} Approved`}
          />
        </div>

        <p className="mt-3 text-xs font-medium text-[var(--accent-amber)]">
          {remaining > 0
            ? `${remaining} XP to complete track`
            : 'All track quests approved!'}
        </p>
      </div>

      <div className="rounded-[22px] border border-[var(--border-subtle)] bg-[var(--surface)] p-5 shadow-[var(--card-shadow)] backdrop-blur-xl">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--ink-soft)]">
          {track}
        </p>
        <p className="mt-1.5 text-sm font-bold text-[var(--ink)]">
          {Math.max(0, totalTasks - approvedCount)} quests remaining
        </p>
        <p className="mt-1 text-xs text-[var(--ink-muted)]">
          Live progress synced with Supabase.
        </p>
      </div>
    </div>
  );
}
