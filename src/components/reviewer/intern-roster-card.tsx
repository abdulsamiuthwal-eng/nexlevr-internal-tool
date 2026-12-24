'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  AlertTriangle,
  Briefcase,
  ExternalLink,
  GitBranch,
  Globe,
  UserX,
  X,
} from 'lucide-react';
import { Alert } from '@/components/ui/alert';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ProgressBar } from '@/components/ui/progress-bar';
import type { InternProgress } from '@/types/database';

export function InternRosterCard({ entry }: { entry: InternProgress }) {
  const router = useRouter();
  const { intern } = entry;
  const showLinks = intern.public_profile !== false;
  const hasLinks =
    showLinks &&
    Boolean(intern.github_url || intern.linkedin_url || intern.portfolio_url);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [reason, setReason] = useState('');
  const [kicking, setKicking] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!confirmOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && !kicking) {
        setConfirmOpen(false);
      }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [confirmOpen, kicking]);

  async function handleKick() {
    setKicking(true);
    setError('');
    try {
      const res = await fetch('/api/reviewer/kick', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ internId: intern.id, reason: reason.trim() }),
      });
      const data = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error ?? 'Could not remove intern.');
        setKicking(false);
        return;
      }
      setConfirmOpen(false);
      router.refresh();
    } catch {
      setError('Network error while removing intern.');
      setKicking(false);
    }
  }

  return (
    <>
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

          <div className="flex items-start gap-3">
            <div className="text-right">
              <p className="text-xl font-bold tracking-[-0.02em] text-[var(--ink)]">
                {entry.earnedXp}{' '}
                <span className="text-xs font-medium text-[var(--ink-soft)]">
                  / {entry.totalXp} XP
                </span>
              </p>
              <p className="mt-0.5 text-[11px] font-medium text-[var(--ink-muted)]">
                {entry.approvedCount}/{entry.totalTasks} approved
                {entry.pendingCount > 0 ? ` · ${entry.pendingCount} pending` : ''}
              </p>
            </div>

            <Button
              type="button"
              variant="ghost"
              size="sm"
              title="Kick out intern & block email"
              onClick={() => {
                setError('');
                setConfirmOpen(true);
              }}
              className="h-8 w-8 rounded-full p-0 text-[var(--ink-soft)] hover:bg-rose-500/10 hover:text-rose-500"
            >
              <UserX className="h-4 w-4" />
            </Button>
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

      {confirmOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={`kick-title-${intern.id}`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
        >
          <div className="animate-popover-in w-full max-w-md rounded-[24px] border border-[var(--border-strong)] bg-[var(--surface)] p-6 shadow-[0_24px_60px_-18px_rgba(0,0,0,0.6)]">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-rose-500/15 text-rose-500">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div>
                  <h4
                    id={`kick-title-${intern.id}`}
                    className="text-base font-bold text-[var(--ink)]"
                  >
                    Kick Out {intern.full_name}?
                  </h4>
                  <p className="text-xs text-[var(--ink-muted)]">
                    {intern.email} will be blocked from signing in. You can
                    reinstate them anytime.
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close"
                disabled={kicking}
                onClick={() => setConfirmOpen(false)}
                className="rounded-full p-1 text-[var(--ink-soft)] hover:bg-[var(--surface-tint)] hover:text-[var(--ink)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              {error ? <Alert variant="error">{error}</Alert> : null}
              <Input
                id={`kick-reason-${intern.id}`}
                label="Reason (Optional)"
                placeholder="e.g. Plagiarism, inactivity, or policy violation"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              />
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-2.5">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={kicking}
                onClick={() => setConfirmOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                isLoading={kicking}
                onClick={handleKick}
              >
                Yes, Kick Out
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
