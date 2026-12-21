import * as React from 'react';
import { cn } from '@/lib/utils/cn';

export function Card({
  className,
  style,
  children,
}: {
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  return (
    <div
      style={style}
      className={cn(
        'rounded-[24px] border border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--ink)] shadow-[var(--card-shadow)] backdrop-blur-xl transition-all duration-300',
        className
      )}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={cn('p-6 pb-3 sm:p-7 sm:pb-3', className)}>{children}</div>;
}

export function CardTitle({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <h2
      className={cn(
        'text-[22px] font-bold leading-[1.25] tracking-[-0.02em] text-[var(--ink)]',
        className
      )}
    >
      {children}
    </h2>
  );
}

export function CardDescription({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <p className={cn('mt-1 text-sm text-[var(--ink-muted)]', className)}>
      {children}
    </p>
  );
}

export function CardContent({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={cn('p-6 pt-3 sm:p-7 sm:pt-3', className)}>{children}</div>;
}
