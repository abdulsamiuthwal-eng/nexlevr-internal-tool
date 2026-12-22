import { Briefcase, ExternalLink, Globe, GitBranch } from 'lucide-react';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { ProgressBar } from '@/components/ui/progress-bar';
import type { InternProgress } from '@/types/database';

export function InternRosterCard({ entry }: { entry: InternProgress }) {
  const { intern } = entry;
  const showLinks = intern.public_profile !== false;
  const hasLinks =
    showLinks &&
    Boolean(intern.github_url || intern.linkedin_url || intern.portfolio_url);

  return (
    <article className="group rounded-[22px] border border-[var(--border-subtle)] bg-[var(--paper)]/85 p-5 backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-ring)] hover:shadow-[var(--card-shadow)]">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3.5">
          <Avatar
            name={intern.full_name}
            role={intern.role}
            avatarUrl={intern.avatar_url}
            className="h-12 w-12 text-sm ring-2 ring-[var(--border-subtle)] transition-all group-hover:ring-[var(--accent-ring)]"
          />
          <div className="min-w-0">
            <h3 className="truncate text-base font-bold tracking-[-0.01em] text-[var(--ink)]">
              {intern.full_name}
            </h3>
            <p className="truncate text-xs text-[var(--ink-muted)]">
              {intern.email}
            </p>
            <Badge className="mt-1.5 text-[10px]">{intern.track}</Badge>
          </div>
        </div>

        <div className="text-right">
          <p className="text-xl font-bold tracking-[-0.02em] text-[var(--ink)]">
            {entry.earnedXp} <span className="text-xs font-medium text-[var(--ink-soft)]">/ {entry.totalXp} XP</span>
          </p>
          <p className="mt-0.5 text-[11px] font-medium text-[var(--ink-muted)]">
            {entry.approvedCount}/{entry.totalTasks} approved
            {entry.pendingCount > 0 ? ` · ${entry.pendingCount} pending` : ''}
          </p>
        </div>
      </div>

      <div className="mt-4">
        <ProgressBar
          value={entry.approvedCount}
          max={entry.totalTasks > 0 ? entry.totalTasks : 1}
          label="Track Completion"
          trackClassName="bg-[var(--surface-tint-hover)]"
        />
      </div>

      {hasLinks ? (
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-3 text-xs">
          {intern.github_url ? (
            <a
              href={intern.github_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] px-3 py-1 font-bold text-[var(--ink-muted)] transition-colors hover:border-[var(--accent-ring)] hover:text-[var(--ink)]"
            >
              <GitBranch className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>GitHub</span>
              <ExternalLink className="h-3 w-3 opacity-60" />
            </a>
          ) : null}
          {intern.linkedin_url ? (
            <a
              href={intern.linkedin_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] px-3 py-1 font-bold text-[var(--ink-muted)] transition-colors hover:border-[var(--accent-ring)] hover:text-[var(--ink)]"
            >
              <Briefcase className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>LinkedIn</span>
              <ExternalLink className="h-3 w-3 opacity-60" />
            </a>
          ) : null}
          {intern.portfolio_url ? (
            <a
              href={intern.portfolio_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] px-3 py-1 font-bold text-[var(--ink-muted)] transition-colors hover:border-[var(--accent-ring)] hover:text-[var(--ink)]"
            >
              <Globe className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>Portfolio</span>
              <ExternalLink className="h-3 w-3 opacity-60" />
            </a>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}
