import { CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';

const HIGHLIGHTS = [
  'End-to-end quest submission & live demo tracking',
  'Role-based access for Interns and Reviewers',
  'Real-time XP progress and actionable review feedback',
];

export function AuthBrandPanel() {
  return (
    <div className="flex flex-col justify-between rounded-2xl bg-zinc-950 p-8 text-white lg:p-10">
      <div>
        <div className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1 text-xs font-medium text-red-400">
          <Sparkles className="h-3.5 w-3.5" />
          <span>AI-Native Full Stack · Advanced Track</span>
        </div>

        <h1 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
          NEXLEVR <span className="text-red-500">Internal Tool</span>
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
          Ship your quests, track XP milestones, and streamline intern code
          reviews in one focused workspace.
        </p>

        <ul className="mt-8 space-y-3.5">
          {HIGHLIGHTS.map((item) => (
            <li key={item} className="flex items-start gap-3 text-sm text-zinc-300">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10 flex items-center gap-3 border-t border-zinc-800 pt-6 text-xs text-zinc-400">
        <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" />
        <span>
          Secured by Supabase Auth &amp; PostgreSQL Row Level Security
        </span>
      </div>
    </div>
  );
}
