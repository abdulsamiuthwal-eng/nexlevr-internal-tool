'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  BookOpen,
  Code2,
  Rocket,
  Sprout,
  TrendingUp,
} from 'lucide-react';
import {
  getTrackCategory,
  parseTrackLabel,
  TRACK_LEVEL_COPY,
  TRACK_LEVELS,
  type TrackLevel,
} from '@/lib/tracks';
import { cn } from '@/lib/utils/cn';

const LEVEL_ICONS: Record<TrackLevel, typeof Rocket> = {
  Beginner: Sprout,
  Intermediate: TrendingUp,
  Advanced: Rocket,
};

interface TrackHeroHeaderProps {
  currentTrack: string;
  taskCount: number;
}

export function TrackHeroHeader({
  currentTrack,
  taskCount,
}: TrackHeroHeaderProps) {
  const router = useRouter();
  const parsed = parseTrackLabel(currentTrack);
  const [selectedLevel, setSelectedLevel] = useState<TrackLevel>(parsed.level);
  const [saving, setSaving] = useState(false);

  const trackName = parsed.name;
  const category = getTrackCategory(trackName);
  const levelInfo = TRACK_LEVEL_COPY[selectedLevel];
  const LevelIcon = LEVEL_ICONS[selectedLevel];

  async function handleLevelChange(nextLevel: TrackLevel) {
    if (nextLevel === selectedLevel || saving) return;
    setSelectedLevel(nextLevel);
    setSaving(true);

    try {
      const response = await fetch('/api/profile/track', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ trackName, trackLevel: nextLevel }),
      });

      if (response.ok) {
        router.refresh();
      } else {
        setSelectedLevel(parsed.level);
      }
    } catch {
      setSelectedLevel(parsed.level);
    } finally {
      setSaving(false);
    }
  }

  function scrollToResources() {
    document
      .getElementById('resources-section')
      ?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <div className="animate-fade-up space-y-6">
      {/* Breadcrumb matching official Nexlevr placement */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-sm font-medium text-[var(--ink-soft)]"
      >
        <span>Tasks</span>
        <span>/</span>
        <span className="inline-flex items-center gap-1.5 text-[var(--ink-muted)]">
          <Code2 className="h-4 w-4 text-[var(--accent)]" />
          <span>{trackName}</span>
        </span>
        <span>/</span>
        <span className="font-bold text-[var(--ink)]">{selectedLevel}</span>
      </nav>

      {/* Hero Title with glassy icon box */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-4 sm:gap-5">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[20px] border border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--accent)] shadow-[var(--card-shadow)] backdrop-blur-xl sm:h-[72px] sm:w-[72px]">
            <LevelIcon className="h-7 w-7 sm:h-8 sm:w-8" />
          </div>

          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--ink-soft)]">
              {category} · {trackName}
            </p>
            <h1 className="mt-1 text-[clamp(38px,5vw,64px)] font-bold leading-[1.02] tracking-[-0.045em] text-[var(--ink)]">
              {selectedLevel} track
            </h1>
          </div>
        </div>

        <p className="max-w-xl text-base leading-relaxed text-[var(--ink-muted)]">
          {levelInfo.subtitle}
        </p>

        {/* 3 glassy meta pills */}
        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] px-4 py-2 text-[13px] font-bold text-[var(--ink)] backdrop-blur-xl">
            <span className="inline-flex items-center gap-1" aria-hidden="true">
              {[1, 2, 3].map((seg) => (
                <span
                  key={seg}
                  className={cn(
                    'h-1.5 w-4 rounded-full transition-colors duration-300',
                    seg <= levelInfo.segments
                      ? 'bg-[var(--accent)]'
                      : 'bg-[var(--border-strong)]'
                  )}
                />
              ))}
            </span>
            <span>{selectedLevel} level</span>
          </div>

          <span className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] px-4 py-2 text-[13px] font-bold text-[var(--ink)] backdrop-blur-xl">
            {taskCount} {taskCount === 1 ? 'task' : 'tasks'}
          </span>

          <span className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] px-4 py-2 text-[13px] font-bold text-[var(--ink)] backdrop-blur-xl">
            Self-paced
          </span>
        </div>
      </div>

      {/* Full-width glassy Beginner / Intermediate / Advanced / Resources pill bar */}
      <div
        role="tablist"
        aria-label="Track level switcher"
        className="flex w-full flex-wrap items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] p-1.5 backdrop-blur-xl"
      >
        {TRACK_LEVELS.map((level) => {
          const Icon = LEVEL_ICONS[level];
          const active = level === selectedLevel;
          return (
            <button
              key={level}
              type="button"
              role="tab"
              aria-selected={active}
              disabled={saving}
              onClick={() => handleLevelChange(level)}
              className={cn(
                'inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-all duration-200',
                active
                  ? 'bg-[var(--cta-bg)] text-[var(--cta-text)] shadow-sm'
                  : 'text-[var(--ink-muted)] hover:bg-[var(--surface-tint)] hover:text-[var(--ink)]'
              )}
            >
              <Icon
                className={cn(
                  'h-4 w-4',
                  active ? 'text-[var(--cta-text)]' : 'text-[var(--accent)]'
                )}
              />
              <span>{level}</span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={scrollToResources}
          className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-[var(--ink-muted)] transition-all duration-200 hover:bg-[var(--surface-tint)] hover:text-[var(--ink)]"
        >
          <BookOpen className="h-4 w-4 text-[var(--accent)]" />
          <span>Resources</span>
        </button>
      </div>
    </div>
  );
}
