'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Search, X } from 'lucide-react';
import {
  NEXLEVR_TRACK_GROUPS,
  TRACK_LEVELS,
  type TrackLevel,
} from '@/lib/tracks';
import { cn } from '@/lib/utils/cn';

interface TrackSelectorProps {
  idPrefix?: string;
  trackName: string;
  trackLevel: TrackLevel;
  onTrackNameChange: (name: string) => void;
  onTrackLevelChange: (level: TrackLevel) => void;
}

export function TrackSelector({
  idPrefix = 'track',
  trackName,
  trackLevel,
  onTrackNameChange,
  onTrackLevelChange,
}: TrackSelectorProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    searchInputRef.current?.focus();

    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return NEXLEVR_TRACK_GROUPS;
    return NEXLEVR_TRACK_GROUPS.map((group) => ({
      ...group,
      tracks: group.tracks.filter(
        (t) =>
          t.toLowerCase().includes(q) ||
          group.category.toLowerCase().includes(q)
      ),
    })).filter((group) => group.tracks.length > 0);
  }, [query]);

  const activeLevelIndex = Math.max(0, TRACK_LEVELS.indexOf(trackLevel));

  return (
    <div className="space-y-3" ref={containerRef}>
      <div className="relative space-y-1.5">
        <p
          id={`${idPrefix}-track-label`}
          className="block text-xs font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)]"
        >
          Internship Track (44 Tracks)
        </p>

        <button
          type="button"
          id={`${idPrefix}-track-trigger`}
          aria-labelledby={`${idPrefix}-track-label ${idPrefix}-track-trigger`}
          aria-haspopup="listbox"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
          className={cn(
            'flex w-full items-center justify-between gap-2 rounded-xl border bg-[var(--paper)] px-4 py-2.5 text-left text-sm font-medium text-[var(--ink)] transition-all duration-200',
            open
              ? 'border-[var(--accent)] ring-2 ring-[var(--accent-ring)]'
              : 'border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
          )}
        >
          <span className="truncate">{trackName}</span>
          <ChevronDown
            className={cn(
              'h-4 w-4 shrink-0 text-[var(--ink-soft)] transition-transform duration-200',
              open && 'rotate-180 text-[var(--accent)]'
            )}
          />
        </button>

        {open ? (
          <div
            role="listbox"
            aria-label="Select internship track"
            className="animate-popover-in absolute left-0 right-0 z-[60] mt-1.5 overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-[0_24px_60px_-18px_rgba(0,0,0,0.45)] backdrop-blur-2xl"
          >
            <div className="flex items-center gap-2 border-b border-[var(--border-subtle)] px-3.5 py-2.5">
              <Search className="h-4 w-4 shrink-0 text-[var(--ink-soft)]" />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search 44 tracks..."
                className="w-full bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--ink-soft)] focus:outline-none"
              />
              {query ? (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setQuery('')}
                  className="rounded-full p-0.5 text-[var(--ink-soft)] hover:bg-[var(--surface-tint)] hover:text-[var(--ink)]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              ) : null}
            </div>

            <div className="max-h-60 overflow-y-auto p-1.5">
              {filteredGroups.length === 0 ? (
                <p className="px-3 py-6 text-center text-xs text-[var(--ink-soft)]">
                  No tracks matching &ldquo;{query}&rdquo;
                </p>
              ) : (
                filteredGroups.map((group) => (
                  <div key={group.category} className="mb-1.5 last:mb-0">
                    <p className="px-3 pb-1 pt-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--ink-soft)]">
                      {group.category}
                    </p>
                    <div className="space-y-0.5">
                      {group.tracks.map((track) => {
                        const selected = track === trackName;
                        return (
                          <button
                            key={track}
                            type="button"
                            role="option"
                            aria-selected={selected}
                            onClick={() => {
                              onTrackNameChange(track);
                              setOpen(false);
                              setQuery('');
                            }}
                            className={cn(
                              'flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm transition-colors duration-150',
                              selected
                                ? 'bg-[var(--accent)]/12 font-bold text-[var(--accent)]'
                                : 'text-[var(--ink)] hover:bg-[var(--surface-tint)]'
                            )}
                          >
                            <span className="truncate">{track}</span>
                            {selected ? (
                              <Check className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                            ) : null}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        ) : null}
      </div>

      {/* Animated sliding Level pill control */}
      <div
        className="space-y-1.5"
        role="group"
        aria-labelledby={`${idPrefix}-level-label`}
      >
        <p
          id={`${idPrefix}-level-label`}
          className="block text-xs font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)]"
        >
          Level
        </p>
        <div className="relative grid grid-cols-3 rounded-full border border-[var(--border-subtle)] bg-[var(--paper)] p-1">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1 top-1 w-[calc((100%-8px)/3)] rounded-full bg-[var(--cta-bg)] shadow-sm transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: `translateX(calc(${activeLevelIndex * 100}%))`,
              left: '4px',
            }}
          />
          {TRACK_LEVELS.map((level) => (
            <button
              key={level}
              type="button"
              onClick={() => onTrackLevelChange(level)}
              className={cn(
                'relative z-10 rounded-full px-2 py-1.5 text-xs font-bold transition-colors duration-200',
                trackLevel === level
                  ? 'text-[var(--cta-text)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              )}
            >
              {level}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
