import { cn } from '@/lib/utils/cn';

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  action,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="animate-fade-up flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow ? (
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="text-[clamp(34px,4.5vw,56px)] font-bold leading-[1.02] tracking-[-0.045em] text-[var(--ink)]">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-2.5 max-w-2xl text-base text-[var(--ink-muted)]">
            {subtitle}
          </p>
        ) : null}
      </div>
      {action ? <div className={cn('shrink-0')}>{action}</div> : null}
    </div>
  );
}
