import { cn } from '@/lib/utils/cn';

export function NexlevrLogo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex flex-col font-bold leading-[0.86] tracking-[-0.06em] text-[var(--ink)] select-none',
        className
      )}
    >
      <span className="text-[19px]">NEX</span>
      <span className="text-[19px]">
        LEVR<span className="text-[var(--accent)]">.</span>
      </span>
    </span>
  );
}
