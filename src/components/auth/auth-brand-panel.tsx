import { CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import { NexlevrLogo } from '@/components/brand/nexlevr-logo';

const HIGHLIGHTS = [
  'End-to-end quest submission & live demo tracking',
  'Role-based access for Interns and Reviewers',
  'Real-time XP progress and actionable review feedback',
];

export function AuthBrandPanel() {
  return (
    <div
      className="animate-fade-up flex flex-col justify-between rounded-[28px] border p-8 lg:p-10"
      style={{
        background: 'var(--rank-card-bg)',
        color: 'var(--rank-card-text)',
        borderColor: 'var(--rank-card-border)',
        boxShadow: 'var(--rank-card-shadow)',
      }}
    >
      <div>
        <NexlevrLogo forceLight className="h-12 sm:h-14" />

        <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--accent-amber)]">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Intern Portal · 44 Tracks · 3 Levels</span>
        </div>

        <h1 className="mt-5 text-[clamp(34px,4vw,52px)] font-bold leading-[1.02] tracking-[-0.045em]">
          Internal <span className="text-[var(--accent)]">Quest</span> Portal.
        </h1>
        <p className="mt-3 text-sm leading-relaxed opacity-75 sm:text-base">
          Ship your quests, track XP milestones, and streamline intern code
          reviews in one focused workspace.
        </p>

        <ul className="mt-8 space-y-3.5">
          {HIGHLIGHTS.map((item) => (
            <li key={item} className="flex items-start gap-3 text-sm opacity-90">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10 flex items-center gap-3 border-t border-white/10 pt-6 text-xs opacity-70">
        <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" />
        <span>
          Secured by Supabase Auth &amp; PostgreSQL Row Level Security
        </span>
      </div>
    </div>
  );
}
