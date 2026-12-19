import { cn } from '@/lib/utils/cn';

interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  barClassName?: string;
}

export function ProgressBar({
  value,
  max = 100,
  label,
  barClassName,
}: ProgressBarProps) {
  const safeMax = max > 0 ? max : 100;
  const percent = Math.min(100, Math.max(0, Math.round((value / safeMax) * 100)));

  return (
    <div className="w-full space-y-1.5">
      {label ? (
        <div className="flex items-center justify-between text-xs font-medium text-zinc-600">
          <span>{label}</span>
          <span>{percent}%</span>
        </div>
      ) : null}
      <div
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-2.5 w-full overflow-hidden rounded-full bg-zinc-200"
      >
        <div
          className={cn(
            'h-full rounded-full bg-red-600 transition-all duration-300',
            barClassName
          )}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
