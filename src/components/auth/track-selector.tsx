'use client';

import { Select } from '@/components/ui/select';
import {
  NEXLEVR_TRACK_GROUPS,
  TRACK_LEVELS,
  type TrackLevel,
} from '@/lib/tracks';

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
  return (
    <div className="space-y-3">
      <Select
        id={`${idPrefix}-select`}
        label="Internship Track (44 Tracks)"
        value={trackName}
        onChange={(e) => onTrackNameChange(e.target.value)}
      >
        {NEXLEVR_TRACK_GROUPS.map((group) => (
          <optgroup key={group.category} label={group.category}>
            {group.tracks.map((track) => (
              <option key={track} value={track}>
                {track}
              </option>
            ))}
          </optgroup>
        ))}
      </Select>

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
        <div className="grid grid-cols-3 gap-1.5">
          {TRACK_LEVELS.map((level) => (
            <button
              key={level}
              type="button"
              onClick={() => onTrackLevelChange(level)}
              className={`rounded-full border px-2.5 py-1.5 text-xs font-bold transition-all duration-150 ${
                trackLevel === level
                  ? 'border-[var(--cta-bg)] bg-[var(--cta-bg)] text-[var(--cta-text)]'
                  : 'border-[var(--border-subtle)] bg-[var(--paper)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {level}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
