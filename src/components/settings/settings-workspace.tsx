'use client';

import { useState } from 'react';
import { Bell, Compass, Palette, Shield, User } from 'lucide-react';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { PageHeader } from '@/components/dashboard/page-header';
import { cn } from '@/lib/utils/cn';
import type { Profile } from '@/types/database';
import { AppearanceTab } from './appearance-tab';
import { NotificationsTab } from './notifications-tab';
import { ProfileTab } from './profile-tab';
import { SecurityTab } from './security-tab';
import { TrackTab } from './track-tab';

type SettingsTabId =
  | 'profile'
  | 'track'
  | 'security'
  | 'appearance'
  | 'notifications';

const TABS: {
  id: SettingsTabId;
  label: string;
  description: string;
  icon: typeof User;
}[] = [
  {
    id: 'profile',
    label: 'Profile',
    description: 'Photo, name, bio & links',
    icon: User,
  },
  {
    id: 'track',
    label: 'Track & Role',
    description: '44 tracks & level',
    icon: Compass,
  },
  {
    id: 'security',
    label: 'Security',
    description: 'Password & session',
    icon: Shield,
  },
  {
    id: 'appearance',
    label: 'Appearance',
    description: 'Light & dark themes',
    icon: Palette,
  },
  {
    id: 'notifications',
    label: 'Notifications',
    description: 'Alerts & privacy',
    icon: Bell,
  },
];

const TAB_ITEM_HEIGHT = 60;
const TAB_ITEM_GAP = 4;

export function SettingsWorkspace({ profile }: { profile: Profile }) {
  const [activeTab, setActiveTab] = useState<SettingsTabId>('profile');
  const activeIndex = Math.max(
    0,
    TABS.findIndex((t) => t.id === activeTab)
  );

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={`Account Settings · ${profile.role}`}
        title="Settings"
        subtitle="Manage your profile, portfolio links, track, password, theme, and alerts."
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[300px_1fr] lg:gap-10">
        {/* Sticky sidebar navigation with sliding active pill */}
        <aside className="animate-fade-up space-y-4 lg:sticky lg:top-28 lg:self-start">
          <Card className="transition-transform duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-ring)]">
            <CardContent className="flex items-center gap-3.5 p-5">
              <Avatar
                name={profile.full_name}
                role={profile.role}
                avatarUrl={profile.avatar_url}
                className="h-12 w-12 text-sm ring-2 ring-[var(--accent-ring)] transition-transform duration-300 hover:scale-105"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-[var(--ink)]">
                  {profile.full_name}
                </p>
                <p className="truncate text-xs text-[var(--ink-muted)]">
                  {profile.email}
                </p>
                <Badge className="mt-1.5 text-[10px]">{profile.role}</Badge>
              </div>
            </CardContent>
          </Card>

          <nav
            aria-label="Settings sections"
            className="relative rounded-[24px] border border-[var(--border-subtle)] bg-[var(--surface)] p-2 shadow-[var(--card-shadow)] backdrop-blur-xl"
          >
            {/* Gliding active background indicator */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-2 right-2 rounded-2xl bg-[var(--cta-bg)] shadow-[0_8px_24px_-10px_var(--accent-glow)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                top: '8px',
                height: `${TAB_ITEM_HEIGHT}px`,
                transform: `translateY(${activeIndex * (TAB_ITEM_HEIGHT + TAB_ITEM_GAP)}px)`,
              }}
            />

            <div className="relative z-10 flex flex-col gap-1">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    style={{ height: `${TAB_ITEM_HEIGHT}px` }}
                    className={cn(
                      'group flex w-full items-center gap-3 rounded-2xl px-3.5 text-left transition-colors duration-200 active:scale-[0.98]',
                      active
                        ? 'text-[var(--cta-text)]'
                        : 'text-[var(--ink-muted)] hover:bg-[var(--surface-tint)] hover:text-[var(--ink)]'
                    )}
                  >
                    <Icon
                      className={cn(
                        'h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110',
                        active ? 'text-[var(--cta-text)]' : 'text-[var(--accent)]'
                      )}
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-bold leading-tight">
                        {tab.label}
                      </p>
                      <p
                        className={cn(
                          'truncate text-[11px] transition-opacity duration-200',
                          active ? 'opacity-75' : 'text-[var(--ink-soft)]'
                        )}
                      >
                        {tab.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </nav>
        </aside>

        {/* Smooth cross-fading & staggered tab content */}
        <section key={activeTab} className="animate-tab-panel min-w-0">
          {activeTab === 'profile' ? <ProfileTab profile={profile} /> : null}
          {activeTab === 'track' ? <TrackTab profile={profile} /> : null}
          {activeTab === 'security' ? <SecurityTab profile={profile} /> : null}
          {activeTab === 'appearance' ? <AppearanceTab /> : null}
          {activeTab === 'notifications' ? (
            <NotificationsTab profile={profile} />
          ) : null}
        </section>
      </div>
    </div>
  );
}
