'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Save, ShieldCheck } from 'lucide-react';
import { TrackSelector } from '@/components/auth/track-selector';
import { Alert } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { parseTrackLabel, type TrackLevel } from '@/lib/tracks';
import type { Profile } from '@/types/database';

export function TrackTab({ profile }: { profile: Profile }) {
  const router = useRouter();
  const initial = parseTrackLabel(profile.track);
  const [trackName, setTrackName] = useState(initial.name);
  const [trackLevel, setTrackLevel] = useState<TrackLevel>(initial.level);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function handleSave() {
    setSaving(true);
    setError('');
    setSuccess('');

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

      setSuccess(`Active track updated to ${result.data?.track}!`);
      router.refresh();
    } catch {
      setError('Network error while updating track.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <Card className="animate-form-swap">
      <CardHeader>
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
          Program Assignment
        </p>
        <CardTitle className="mt-1">Track &amp; Role</CardTitle>
        <CardDescription>
          {profile.role === 'reviewer'
            ? 'Your reviewer role covers submissions across all 44 Nexlevr tracks.'
            : 'Choose any of the 44 official Nexlevr tracks and your current level.'}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--paper)]/70 p-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--ink-soft)]">
              Current Role
            </p>
            <p className="mt-1 text-base font-bold capitalize text-[var(--ink)]">
              {profile.role}
            </p>
          </div>
          <Badge>{profile.role === 'reviewer' ? 'All 44 Tracks' : profile.track}</Badge>
        </div>

        {profile.role === 'reviewer' ? (
          <div className="flex items-start gap-3 rounded-2xl border border-[var(--win-box-border)] bg-[var(--win-box-bg)] p-4 text-sm text-[var(--ink)]">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]" />
            <p className="leading-relaxed">
              Reviewer accounts have access to inspect quest submissions, leave
              feedback, and approve or request revisions across every intern
              track.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {error ? <Alert variant="error">{error}</Alert> : null}
            {success ? <Alert variant="success">{success}</Alert> : null}

            <TrackSelector
              idPrefix="settings-track"
              trackName={trackName}
              trackLevel={trackLevel}
              onTrackNameChange={setTrackName}
              onTrackLevelChange={setTrackLevel}
            />

            <div className="flex justify-end">
              <Button
                type="button"
                variant="secondary"
                size="lg"
                isLoading={saving}
                onClick={handleSave}
              >
                <Save className="h-4 w-4" />
                <span>Save Track</span>
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
