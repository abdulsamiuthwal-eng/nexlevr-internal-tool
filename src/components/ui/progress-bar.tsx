import { cn } from '@/lib/utils/cn';

interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  trackClassName?: string;
  barClassName?: string;
}

export function ProgressBar({
  value,
  max = 100,
  label,
  trackClassName,
  barClassName,
}: ProgressBarProps) {
  const safeMax = max > 0 ? max : 100;
  const percent = Math.min(100, Math.max(0, Math.round((value / safeMax) * 100)));

  return (
    <div className="w-full space-y-2">
      {label ? (
        <div className="flex items-center justify-between text-xs font-medium opacity-80">
          <span>{label}</span>
          <span className="font-bold">{percent}%</span>
        </div>
      ) : null}
      <div
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        className={cn(
          'h-2.5 w-full overflow-hidden rounded-full bg-white/15',
          trackClassName
        )}
      >
        <div
          className={cn(
            'h-full rounded-full transition-all duration-500 ease-out',
            barClassName
          )}
          style={{
            width: `${percent}%`,
            background: barClassName
              ? undefined
              : 'linear-gradient(90deg, var(--accent), var(--accent-amber))',
          }}
        />
      </div>
    </div>
  );
}
