'use client';

import { useEffect, useRef, useState } from 'react';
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
  const [prevPropLevel, setPrevPropLevel] = useState<TrackLevel>(parsed.level);
  const [saving, setSaving] = useState(false);

  if (parsed.level !== prevPropLevel) {
    setPrevPropLevel(parsed.level);
    setSelectedLevel(parsed.level);
  }

  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [pillStyle, setPillStyle] = useState<{
    left: number;
    width: number;
    top: number;
    height: number;
    ready: boolean;
  }>({ left: 0, width: 0, top: 6, height: 0, ready: false });

  const trackName = parsed.name;
  const category = getTrackCategory(trackName);
  const levelInfo = TRACK_LEVEL_COPY[selectedLevel];
  const LevelIcon = LEVEL_ICONS[selectedLevel];
  const activeIndex = TRACK_LEVELS.indexOf(selectedLevel);

  useEffect(() => {
    function measure() {
      const el = activeIndex >= 0 ? buttonRefs.current[activeIndex] : null;
      if (!el) return;
      setPillStyle({
        left: el.offsetLeft,
        width: el.offsetWidth,
        top: el.offsetTop,
        height: el.offsetHeight,
        ready: true,
      });
    }
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [activeIndex, selectedLevel]);

  async function handleLevelChange(nextLevel: TrackLevel) {
    if (nextLevel === selectedLevel) return;
    const prevLevel = selectedLevel;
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
        setSelectedLevel(prevLevel);
      }
    } catch {
      setSelectedLevel(prevLevel);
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
        <span
          key={selectedLevel}
          className="animate-level-swap font-bold text-[var(--ink)]"
        >
          {selectedLevel}
        </span>
      </nav>

      {/* Hero Title with smooth level swap */}
      <div key={selectedLevel} className="animate-level-swap space-y-4">
        <div className="flex flex-wrap items-center gap-4 sm:gap-5">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[20px] border border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--accent)] shadow-[var(--card-shadow)] backdrop-blur-xl transition-transform duration-300 hover:scale-105 sm:h-[72px] sm:w-[72px]">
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
                    'h-1.5 w-4 rounded-full transition-all duration-300',
                    seg <= levelInfo.segments
                      ? 'bg-[var(--accent)] shadow-[0_0_8px_var(--accent-glow)]'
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

      {/* Full-width glassy level switcher pill bar with gliding active thumb */}
      <div
        role="tablist"
        aria-label="Track level switcher"
        className="relative flex w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] p-1.5 backdrop-blur-xl sm:gap-1.5"
      >
        {pillStyle.ready ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute rounded-full bg-[var(--cta-bg)] shadow-[0_6px_20px_-6px_var(--accent-glow)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              left: `${pillStyle.left}px`,
              width: `${pillStyle.width}px`,
              top: `${pillStyle.top}px`,
              height: `${pillStyle.height}px`,
            }}
          />
        ) : null}

        {TRACK_LEVELS.map((level, idx) => {
          const Icon = LEVEL_ICONS[level];
          const active = level === selectedLevel;
          return (
            <button
              key={level}
              ref={(node) => {
                buttonRefs.current[idx] = node;
              }}
              type="button"
              role="tab"
              aria-selected={active}
              aria-busy={active && saving}
              onClick={() => handleLevelChange(level)}
              className={cn(
                'relative z-10 inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-bold transition-colors duration-200 active:scale-95 sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm',
                active
                  ? 'text-[var(--cta-text)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              )}
            >
              <Icon
                className={cn(
                  'h-4 w-4 transition-colors duration-200',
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
          className="relative z-10 inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-bold text-[var(--ink-muted)] transition-all duration-200 hover:bg-[var(--surface-tint)] hover:text-[var(--ink)] active:scale-95 sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm"
        >
          <BookOpen className="h-4 w-4 text-[var(--accent)]" />
          <span>Resources</span>
        </button>
      </div>
    </div>
  );
}
