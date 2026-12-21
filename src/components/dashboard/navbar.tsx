'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, Menu, Settings, X } from 'lucide-react';
import { NexlevrLogo } from '@/components/brand/nexlevr-logo';
import { ThemeToggle } from '@/components/theme/theme-toggle';
import { Avatar } from '@/components/ui/avatar';
import { cn } from '@/lib/utils/cn';
import type { Profile } from '@/types/database';
import { getNavLinksForRole } from './nav-links';

export function Navbar({ profile }: { profile: Profile }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navLinks = getNavLinksForRole(profile.role);
  const allLinks = [...navLinks, { label: 'Settings', href: '/settings' }];
  const onSettings = pathname.startsWith('/settings');

  const navRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const [pillStyle, setPillStyle] = useState<{
    left: number;
    width: number;
    ready: boolean;
  }>({ left: 0, width: 0, ready: false });

  const activeIndex = allLinks.findIndex((item) =>
    pathname.startsWith(item.href)
  );

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    function measure() {
      const el = activeIndex >= 0 ? itemRefs.current[activeIndex] : null;
      if (!el) return;
      setPillStyle({
        left: el.offsetLeft,
        width: el.offsetWidth,
        ready: true,
      });
    }
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [activeIndex, pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 sm:pt-5">
      <div
        className={cn(
          'mx-auto grid max-w-[1440px] grid-cols-[1fr_auto] items-center rounded-full px-3 py-2 transition-all duration-500 lg:grid-cols-[1fr_auto_1fr]',
          scrolled
            ? 'border border-[var(--border-subtle)] bg-[var(--nav-glass)] shadow-sm backdrop-blur-2xl'
            : 'border border-transparent bg-transparent'
        )}
      >
        <Link
          href={profile.role === 'reviewer' ? '/reviewer' : '/intern'}
          className="inline-flex w-fit items-center gap-3 pl-2"
        >
          <NexlevrLogo />
        </Link>

        <nav
          ref={navRef}
          className="relative hidden items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-tint)] p-1 backdrop-blur-2xl lg:flex"
        >
          {pillStyle.ready ? (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-1 top-1 rounded-full bg-[var(--cta-bg)] shadow-sm transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                left: `${pillStyle.left}px`,
                width: `${pillStyle.width}px`,
              }}
            />
          ) : null}

          {allLinks.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <Link
                key={item.href}
                href={item.href}
                ref={(node) => {
                  itemRefs.current[idx] = node;
                }}
                className={cn(
                  'relative z-10 rounded-full px-5 py-2 text-[15px] font-medium transition-colors duration-200',
                  active
                    ? 'text-[var(--cta-text)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center justify-end gap-2.5">
          <Link
            href="/settings"
            aria-label="Account settings"
            title="Account settings"
            className={cn(
              'group inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-150 hover:scale-105 active:scale-95',
              onSettings
                ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-contrast)] shadow-[0_6px_20px_-6px_var(--accent-glow)]'
                : 'border-[var(--border-subtle)] bg-[var(--surface-tint)] text-[var(--ink)] hover:bg-[var(--surface-tint-hover)]'
            )}
          >
            <Settings className="h-[18px] w-[18px] transition-transform duration-300 group-hover:rotate-45" />
          </Link>

          <ThemeToggle />

          <div className="hidden items-center gap-2.5 lg:flex">
            <Link href="/settings" title={profile.full_name}>
              <Avatar
                name={profile.full_name}
                role={profile.role}
                avatarUrl={profile.avatar_url}
              />
            </Link>
            <form action="/auth/signout" method="post">
              <button
                type="submit"
                className="inline-flex h-11 items-center gap-3 rounded-full bg-[var(--cta-bg)] py-1.5 pl-5 pr-1.5 text-sm font-bold text-[var(--cta-text)] transition-all duration-150 hover:brightness-110 active:scale-95"
              >
                <span>Sign Out</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--paper)] text-[var(--ink)]">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </button>
            </form>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--surface-tint)] text-[var(--ink)] backdrop-blur-md lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="animate-popover-in mx-auto mt-2 max-w-[1440px] rounded-[24px] border border-[var(--border-subtle)] bg-[var(--surface)] p-4 shadow-[var(--card-shadow)] backdrop-blur-2xl lg:hidden">
          <div className="flex items-center gap-3 pb-3">
            <Avatar
              name={profile.full_name}
              role={profile.role}
              avatarUrl={profile.avatar_url}
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold text-[var(--ink)]">
                {profile.full_name}
              </p>
              <p className="truncate text-xs text-[var(--ink-muted)]">
                {profile.email}
              </p>
            </div>
          </div>
          <nav className="space-y-1 border-t border-[var(--border-subtle)] pt-3">
            {allLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-full px-4 py-2 text-sm font-medium text-[var(--ink)] hover:bg-[var(--surface-tint)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <form action="/auth/signout" method="post" className="mt-3 pt-2">
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--cta-bg)] px-5 py-2.5 text-sm font-bold text-[var(--cta-text)]"
            >
              <span>Sign Out</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      ) : null}
    </header>
  );
}
