'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils/cn';

const REST_OF_BRAND = 'EXLEVR';
const SUB_TITLE = 'Internal Tool';
const SLOGAN = 'Ship real quests. Track verified XP. Built for builders.';

export function LoginIntroSplash() {
  const [typedBrand, setTypedBrand] = useState('');
  const [typedSub, setTypedSub] = useState('');
  const [showSlogan, setShowSlogan] = useState(false);
  const [slidingUp, setSlidingUp] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];

    // 1. Type "EXLEVR" after initial N reveal (350ms)
    REST_OF_BRAND.split('').forEach((_, idx) => {
      timers.push(
        setTimeout(() => {
          if (!cancelled) {
            setTypedBrand(REST_OF_BRAND.slice(0, idx + 1));
          }
        }, 360 + idx * 70)
      );
    });

    // 2. Type "Internal Tool"
    const subStart = 360 + REST_OF_BRAND.length * 70 + 120;
    SUB_TITLE.split('').forEach((_, idx) => {
      timers.push(
        setTimeout(() => {
          if (!cancelled) {
            setTypedSub(SUB_TITLE.slice(0, idx + 1));
          }
        }, subStart + idx * 45)
      );
    });

    // 3. Reveal slogan
    const sloganAt = subStart + SUB_TITLE.length * 45 + 160;
    timers.push(
      setTimeout(() => {
        if (!cancelled) setShowSlogan(true);
      }, sloganAt)
    );

    // 4. Slide whole splash upward
    timers.push(
      setTimeout(() => {
        if (!cancelled) setSlidingUp(true);
      }, sloganAt + 950)
    );

    // 5. Unmount after slide completes
    timers.push(
      setTimeout(() => {
        if (!cancelled) setDismissed(true);
      }, sloganAt + 1650)
    );

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, []);

  if (dismissed) return null;

  return (
    <div
      aria-hidden={slidingUp}
      className={cn(
        'fixed inset-0 z-[120] flex flex-col items-center justify-center bg-white/85 px-6 text-center backdrop-blur-2xl transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
        slidingUp ? '-translate-y-full' : 'translate-y-0'
      )}
    >
      <button
        type="button"
        onClick={() => {
          setSlidingUp(true);
          setTimeout(() => setDismissed(true), 650);
        }}
        className="absolute right-5 top-5 rounded-full border border-zinc-300/80 bg-white/70 px-3.5 py-1.5 text-xs font-bold text-zinc-700 transition-colors hover:bg-white hover:text-zinc-950"
      >
        Skip
      </button>

      <div className="max-w-3xl space-y-4">
        <div className="flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1">
          <span className="inline-flex items-baseline text-[clamp(44px,9vw,86px)] font-bold leading-none tracking-[-0.05em] text-zinc-950">
            <span className="animate-n-pop inline-block rounded-2xl bg-[#d7372a] px-3 py-1 text-white shadow-[0_12px_36px_-8px_rgba(215,55,42,0.55)]">
              N
            </span>
            <span className="ml-1">{typedBrand}</span>
          </span>

          {typedSub ? (
            <span className="text-[clamp(30px,6vw,60px)] font-bold leading-none tracking-[-0.04em] text-[#d7372a]">
              {typedSub}
            </span>
          ) : null}

          <span
            aria-hidden="true"
            className="inline-block h-[clamp(32px,6vw,62px)] w-[3px] animate-pulse rounded-full bg-[#d7372a]"
          />
        </div>

        <p
          className={cn(
            'mx-auto max-w-lg text-sm font-medium text-zinc-600 transition-all duration-500 sm:text-lg',
            showSlogan
              ? 'translate-y-0 opacity-100'
              : 'translate-y-3 opacity-0'
          )}
        >
          {SLOGAN}
        </p>
      </div>
    </div>
  );
}
