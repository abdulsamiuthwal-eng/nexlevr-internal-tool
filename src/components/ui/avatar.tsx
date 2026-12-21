import { getInitials } from '@/lib/utils/initials';
import { cn } from '@/lib/utils/cn';
import type { UserRole } from '@/types/database';

export function Avatar({
  name,
  role = 'intern',
  avatarUrl,
  className,
}: {
  name: string;
  role?: UserRole;
  avatarUrl?: string | null;
  className?: string;
}) {
  const hasPhoto = Boolean(avatarUrl && avatarUrl.trim().length > 0);

  return (
    <div
      aria-label={name}
      className={cn(
        'relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full text-xs font-semibold tracking-wide',
        role === 'reviewer'
          ? 'bg-[var(--accent)] text-[var(--accent-contrast)] ring-2 ring-[var(--accent-ring)]'
          : 'bg-[var(--cta-bg)] text-[var(--cta-text)]',
        className
      )}
    >
      {hasPhoto ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={avatarUrl!.trim()}
          alt={name}
          className="h-full w-full object-cover"
        />
      ) : (
        getInitials(name)
      )}
    </div>
  );
}
