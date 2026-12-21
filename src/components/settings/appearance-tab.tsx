'use client';

import { Check, Moon, Sun } from 'lucide-react';
import { useTheme, type Theme } from '@/components/theme/theme-provider';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils/cn';

const THEMES: {
  id: Theme;
  title: string;
  description: string;
  previewBg: string;
  previewCard: string;
  previewAccent: string;
}[] = [
  {
    id: 'light',
    title: 'Light Mode',
    description: 'Warm cream paper (#f6f3ee) with crisp ink & coral accents.',
    previewBg: '#f6f3ee',
    previewCard: '#ffffff',
    previewAccent: '#d7372a',
  },
  {
    id: 'dark',
    title: 'Dark Mode',
    description: 'Deep obsidian (#090607) with blood-red bulb glow & silk waves.',
    previewBg: '#090607',
    previewCard: '#171012',
    previewAccent: '#e11d2e',
  },
];

export function AppearanceTab() {
  const { theme, toggleTheme } = useTheme();

  function selectTheme(next: Theme) {
    if (next !== theme) toggleTheme();
  }

  return (
    <Card className="animate-form-swap">
      <CardHeader>
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
          Personalization
        </p>
        <CardTitle className="mt-1">Appearance &amp; Theme</CardTitle>
        <CardDescription>
          Switch between Nexlevr warm light mode and blood-red obsidian dark mode.
        </CardDescription>
      </CardHeader>

      <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {THEMES.map((option) => {
          const active = theme === option.id;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => selectTheme(option.id)}
              className={cn(
                'group rounded-2xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5',
                active
                  ? 'border-[var(--accent)] bg-[var(--win-box-bg)] ring-2 ring-[var(--accent-ring)]'
                  : 'border-[var(--border-subtle)] bg-[var(--paper)]/70 hover:border-[var(--border-strong)]'
              )}
            >
              <div
                className="relative mb-4 h-28 overflow-hidden rounded-xl border border-black/10 p-3"
                style={{ backgroundColor: option.previewBg }}
              >
                <div
                  className="h-full rounded-lg p-3 shadow-sm"
                  style={{ backgroundColor: option.previewCard }}
                >
                  <div
                    className="h-2 w-12 rounded-full"
                    style={{ backgroundColor: option.previewAccent }}
                  />
                  <div className="mt-2 h-2 w-24 rounded-full bg-current opacity-20" />
                  <div className="mt-1.5 h-2 w-16 rounded-full bg-current opacity-15" />
                </div>
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-sm font-bold text-[var(--ink)]">
                  {option.id === 'light' ? (
                    <Sun className="h-4 w-4 text-[var(--accent)]" />
                  ) : (
                    <Moon className="h-4 w-4 text-[var(--accent)]" />
                  )}
                  {option.title}
                </span>
                {active ? (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-contrast)]">
                    <Check className="h-3 w-3" />
                  </span>
                ) : null}
              </div>
              <p className="mt-1 text-xs text-[var(--ink-muted)]">
                {option.description}
              </p>
            </button>
          );
        })}
      </CardContent>
    </Card>
  );
}
