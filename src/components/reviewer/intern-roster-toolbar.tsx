import { Globe, Search, X } from 'lucide-react';
import { Select } from '@/components/ui/select';

interface InternRosterToolbarProps {
  query: string;
  onQueryChange: (next: string) => void;
  trackFilter: string;
  onTrackFilterChange: (next: string) => void;
  trackOptions: string[];
  resultCount: number;
}

export function InternRosterToolbar({
  query,
  onQueryChange,
  trackFilter,
  onTrackFilterChange,
  trackOptions,
  resultCount,
}: InternRosterToolbarProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-end">
        <div className="relative flex-1 space-y-1.5">
          <label
            htmlFor="roster-search"
            className="block text-xs font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)]"
          >
            Search Interns
          </label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-soft)]" />
            <input
              id="roster-search"
              type="text"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="Name, email, or track..."
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--paper)] py-2.5 pl-10 pr-9 text-sm text-[var(--ink)] placeholder:text-[var(--ink-soft)] transition-colors focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-ring)]"
            />
            {query ? (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => onQueryChange('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-[var(--ink-soft)] hover:bg-[var(--surface-tint)] hover:text-[var(--ink)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : null}
          </div>
        </div>

        <div className="w-full sm:w-64">
          <Select
            id="roster-track-filter"
            label="Track"
            value={trackFilter}
            onChange={(e) => onTrackFilterChange(e.target.value)}
          >
            <option value="all">All Active Tracks</option>
            {trackOptions.map((track) => (
              <option key={track} value={track}>
                {track}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <span className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-tint)] px-3.5 text-xs font-bold text-[var(--ink-muted)]">
        <Globe className="h-3.5 w-3.5 text-[var(--accent)]" />
        <span>
          {resultCount} {resultCount === 1 ? 'intern' : 'interns'}
        </span>
      </span>
    </div>
  );
}
