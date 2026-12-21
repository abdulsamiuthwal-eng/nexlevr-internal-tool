import Image from 'next/image';
import { cn } from '@/lib/utils/cn';

export function NexlevrLogo({
  className,
  forceLight = false,
}: {
  className?: string;
  forceLight?: boolean;
}) {
  return (
    <Image
      src="/nexlevr-logo.png"
      alt="NEXLEVR"
      width={66}
      height={48}
      priority
      className={cn(
        'h-10 w-auto select-none object-contain transition-[filter] duration-300 sm:h-11',
        forceLight ? 'nexlevr-logo-img-light' : 'nexlevr-logo-img',
        className
      )}
    />
  );
}
