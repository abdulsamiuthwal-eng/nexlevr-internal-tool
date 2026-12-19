'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { SignOutButton } from '@/components/auth/sign-out-button';
import { cn } from '@/lib/utils/cn';
import type { Profile } from '@/types/database';
import { getNavLinksForRole } from './nav-links';

export function Navbar({ profile }: { profile: Profile }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navLinks = getNavLinksForRole(profile.role);

  return (
    <header className="sticky top-0 z-30 border-b border-zinc-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-6">
          <Link
            href={profile.role === 'reviewer' ? '/reviewer' : '/intern'}
            className="flex items-center gap-2 text-lg font-bold tracking-tight text-zinc-900"
          >
            <span>NEXLEVR</span>
            <span className="rounded bg-red-600 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
              Internal
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {navLinks.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'rounded-lg px-3 py-1.5 text-sm font-medium transition-colors',
                    active
                      ? 'bg-zinc-900 text-white'
                      : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900'
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Badge
            className={cn(
              'capitalize',
              profile.role === 'reviewer'
                ? 'border-red-200 bg-red-50 text-red-700'
                : 'border-zinc-200 bg-zinc-100 text-zinc-700'
            )}
          >
            {profile.role}
          </Badge>
          <div className="flex items-center gap-2.5">
            <Avatar name={profile.full_name} role={profile.role} />
            <div className="text-left leading-tight">
              <p className="text-sm font-medium text-zinc-900">
                {profile.full_name}
              </p>
              <p className="text-xs text-zinc-500">{profile.email}</p>
            </div>
          </div>
          <SignOutButton />
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded-lg p-2 text-zinc-600 hover:bg-zinc-100 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen ? (
        <div className="border-t border-zinc-200 bg-white px-4 py-4 md:hidden">
          <div className="flex items-center gap-3 pb-3">
            <Avatar name={profile.full_name} role={profile.role} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-zinc-900">
                {profile.full_name}
              </p>
              <p className="truncate text-xs text-zinc-500">{profile.email}</p>
            </div>
            <Badge className="border-zinc-200 bg-zinc-100 text-zinc-700 capitalize">
              {profile.role}
            </Badge>
          </div>
          <nav className="space-y-1 border-t border-zinc-100 pt-3">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-3 border-t border-zinc-100 pt-3">
            <SignOutButton />
          </div>
        </div>
      ) : null}
    </header>
  );
}
