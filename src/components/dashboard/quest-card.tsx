import { Lock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils/cn';
import type { SubmissionStatus, Task } from '@/types/database';
import { StatusBadge } from './status-badge';

interface QuestCardProps {
  task: Task;
  status?: SubmissionStatus;
  active?: boolean;
  locked?: boolean;
  winCondition?: string;
  children?: React.ReactNode;
}

export function QuestCard({
  task,
  status,
  active = false,
  locked = false,
  winCondition,
  children,
}: QuestCardProps) {
  return (
    <div className="relative flex gap-3 sm:gap-5">
      <div className="flex flex-col items-center">
        <div className="relative flex h-11 w-11 shrink-0 items-center justify-center">
          {active ? (
            <>
              <span
                aria-hidden="true"
                className="quest-node-halo pointer-events-none absolute inset-0 rounded-full border-2 border-[var(--accent)]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2 rounded-full bg-[radial-gradient(circle,var(--accent-glow)_0%,transparent_70%)] opacity-70 blur-sm"
              />
            </>
          ) : null}
          <div
            className={cn(
              'relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-all duration-300',
              active
                ? 'quest-node-glow bg-[var(--cta-bg)] text-[var(--cta-text)]'
                : locked
                  ? 'border border-[var(--border-subtle)] bg-[var(--surface-muted)] text-[var(--ink-soft)] backdrop-blur-md'
                  : 'border border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--ink)] backdrop-blur-md'
            )}
          >
            {locked ? <Lock className="h-4 w-4" /> : task.order_index}
          </div>
        </div>
        <div className="mt-2 w-px flex-1 bg-[var(--border-subtle)]" />
      </div>

      <article
        className={cn(
          'mb-5 flex-1 rounded-[24px] border p-6 backdrop-blur-xl transition-all duration-300 sm:p-8',
          active
            ? 'border-[var(--accent-ring)]'
            : 'border-[var(--border-subtle)] bg-[var(--surface-muted)] hover:-translate-y-0.5'
        )}
        style={
          active
            ? {
                background: 'var(--active-quest-bg)',
                boxShadow: 'var(--active-quest-shadow)',
              }
            : undefined
        }
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--ink-soft)]">
                Quest {task.order_index}
              </span>
              {active ? (
                <span className="rounded-full bg-[var(--accent)] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--accent-contrast)]">
                  Your Next Move
                </span>
              ) : null}
              {status ? <StatusBadge status={status} /> : null}
            </div>
            <h3 className="text-[22px] font-bold leading-[1.25] tracking-[-0.02em] text-[var(--ink)]">
              {task.title}
            </h3>
          </div>
          <Badge className="shrink-0">+{task.xp} XP</Badge>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-[1fr_240px]">
          <div className="space-y-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--ink-soft)]">
              Your Mission
            </p>
            <p
              className={cn(
                'text-sm leading-relaxed text-[var(--ink-muted)]',
                locked && 'select-none blur-[2px]'
              )}
            >
              {task.description}
            </p>
          </div>

          {winCondition ? (
            <div
              className="rounded-2xl border p-4"
              style={{
                background: 'var(--win-box-bg)',
                borderColor: 'var(--win-box-border)',
              }}
            >
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
                Win Condition
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink)]">
                {winCondition}
              </p>
            </div>
          ) : null}
        </div>

        {children ? <div className="mt-5">{children}</div> : null}
      </article>
    </div>
  );
}
