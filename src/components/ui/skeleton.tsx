import { cn } from '@/lib/utils/cn';

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'animate-pulse rounded-[20px] bg-[var(--surface-tint-hover)]',
        className
      )}
    />
  );
}
