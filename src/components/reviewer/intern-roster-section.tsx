'use client';

import { useMemo, useState } from 'react';
import { Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { EmptyState } from '@/components/ui/empty-state';
import {
  filterInternProgressList,
  getActiveTrackNames,
} from '@/lib/reviewer/filters';
import type { InternProgress } from '@/types/database';
import { InternRosterCard } from './intern-roster-card';
import { InternRosterToolbar } from './intern-roster-toolbar';

export function InternRosterSection({
  internProgressList,
}: {
  internProgressList: InternProgress[];
}) {
  const [query, setQuery] = useState('');
  const [trackFilter, setTrackFilter] = useState('all');

  const trackOptions = useMemo(
    () => getActiveTrackNames(internProgressList),
    [internProgressList]
  );

  const filtered = useMemo(
    () => filterInternProgressList(internProgressList, query, trackFilter),
    [internProgressList, query, trackFilter]
  );

  return (
    <Card>
      <CardHeader className="space-y-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
            Cohort Overview
          </p>
          <CardTitle className="mt-1">Active Interns</CardTitle>
        </div>

        <InternRosterToolbar
          query={query}
          onQueryChange={setQuery}
          trackFilter={trackFilter}
          onTrackFilterChange={setTrackFilter}
          trackOptions={trackOptions}
          resultCount={filtered.length}
        />
      </CardHeader>

      <CardContent>
        {internProgressList.length === 0 ? (
          <EmptyState
            icon={Users}
            title="No interns enrolled yet"
            description="Once interns create an account on the portal, their track, XP progress, and portfolio links will appear here."
          />
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={Users}
            title="No matching interns"
            description="Try clearing your search query or switching the track filter back to All Active Tracks."
          />
        ) : (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {filtered.map((entry) => (
              <InternRosterCard key={entry.intern.id} entry={entry} />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
