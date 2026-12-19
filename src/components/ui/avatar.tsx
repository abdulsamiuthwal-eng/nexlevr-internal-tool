import { getInitials } from '@/lib/utils/initials';
import { cn } from '@/lib/utils/cn';
import type { UserRole } from '@/types/database';

export function Avatar({
  name,
  role = 'intern',
  className,
}: {
  name: string;
  role?: UserRole;
  className?: string;
}) {
  return (
    <div
      aria-label={name}
      className={cn(
        'flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold tracking-wide',
        role === 'reviewer'
          ? 'bg-red-600 text-white'
          : 'bg-zinc-900 text-white',
        className
      )}
    >
      {getInitials(name)}
    </div>
  );
}
