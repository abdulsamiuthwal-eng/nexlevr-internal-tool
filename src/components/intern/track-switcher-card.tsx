'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Compass } from 'lucide-react';
import { TrackSelector } from '@/components/auth/track-selector';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { parseTrackLabel, type TrackLevel } from '@/lib/tracks';

export function TrackSwitcherCard({ currentTrack }: { currentTrack: string }) {
  const router = useRouter();
  const initial = parseTrackLabel(currentTrack);
  const [open, setOpen] = useState(false);
  const [trackName, setTrackName] = useState(initial.name);
  const [trackLevel, setTrackLevel] = useState<TrackLevel>(initial.level);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function handleSave() {
    setSaving(true);
    setMessage('');
    setError('');

    try {
      const response = await fetch('/api/profile/track', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ trackName, trackLevel }),
      });

      const result = (await response.json()) as {
        ok: boolean;
        data?: { track: string };
        error?: string;
      };

      if (!response.ok || !result.ok) {
        setError(result.error ?? 'Could not update track.');
        return;
      }

      setMessage(`Updated to ${result.data?.track}`);
      setOpen(false);
      router.refresh();
    } catch {
      setError('Network error while updating track.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <Card>
      <CardContent className="space-y-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
              <Compass className="h-3.5 w-3.5" />
              <span>Your Track</span>
            </p>
            <p className="mt-1 truncate text-sm font-bold text-[var(--ink)]">
              {currentTrack}
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? 'Close' : 'Change'}
          </Button>
        </div>

        {error ? <Alert variant="error">{error}</Alert> : null}
        {message ? <Alert variant="success">{message}</Alert> : null}

        {open ? (
          <div className="space-y-3 border-t border-[var(--border-subtle)] pt-3">
            <TrackSelector
              idPrefix="switcher"
              trackName={trackName}
              trackLevel={trackLevel}
              onTrackNameChange={setTrackName}
              onTrackLevelChange={setTrackLevel}
            />
            <Button
              type="button"
              variant="secondary"
              size="sm"
              isLoading={saving}
              onClick={handleSave}
              className="w-full"
            >
              Save Track
            </Button>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
