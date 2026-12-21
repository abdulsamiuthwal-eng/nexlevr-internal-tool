'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Save } from 'lucide-react';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils/cn';
import type { Profile } from '@/types/database';

function ToggleRow({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--paper)]/70 p-4">
      <div>
        <p className="text-sm font-bold text-[var(--ink)]">{label}</p>
        <p className="mt-0.5 text-xs text-[var(--ink-muted)]">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200',
          checked ? 'bg-[var(--accent)]' : 'bg-[var(--border-strong)]'
        )}
      >
        <span
          className={cn(
            'inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform duration-200',
            checked ? 'translate-x-6' : 'translate-x-1'
          )}
        />
      </button>
    </div>
  );
}

export function NotificationsTab({ profile }: { profile: Profile }) {
  const router = useRouter();
  const [emailNotifications, setEmailNotifications] = useState(
    profile.email_notifications ?? true
  );
  const [reviewAlerts, setReviewAlerts] = useState(
    profile.review_alerts ?? true
  );
  const [publicProfile, setPublicProfile] = useState(
    profile.public_profile ?? true
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function handleSave() {
    setSaving(true);
    setError('');
    setSuccess('');

    try {
      const response = await fetch('/api/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email_notifications: emailNotifications,
          review_alerts: reviewAlerts,
          public_profile: publicProfile,
        }),
      });

      const result = (await response.json()) as {
        ok: boolean;
        error?: string;
      };

      if (!response.ok || !result.ok) {
        setError(result.error ?? 'Could not save preferences.');
        return;
      }

      setSuccess('Preferences saved!');
      router.refresh();
    } catch {
      setError('Network error while saving preferences.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <Card className="animate-form-swap">
      <CardHeader>
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
          Alerts &amp; Visibility
        </p>
        <CardTitle className="mt-1">Notifications &amp; Privacy</CardTitle>
        <CardDescription>
          Control how updates reach you and whether your profile links are visible.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {error ? <Alert variant="error">{error}</Alert> : null}
        {success ? <Alert variant="success">{success}</Alert> : null}

        <ToggleRow
          label="Email Notifications"
          description="Receive track updates, milestones, and certificate announcements."
          checked={emailNotifications}
          onChange={setEmailNotifications}
        />

        <ToggleRow
          label="Review & Feedback Alerts"
          description="Get notified when a reviewer approves or requests changes on a quest."
          checked={reviewAlerts}
          onChange={setReviewAlerts}
        />

        <ToggleRow
          label="Show Profile & Portfolio Links"
          description="Display your GitHub, LinkedIn, and portfolio links to reviewers."
          checked={publicProfile}
          onChange={setPublicProfile}
        />

        <div className="flex justify-end pt-2">
          <Button
            type="button"
            variant="secondary"
            size="lg"
            isLoading={saving}
            onClick={handleSave}
          >
            <Save className="h-4 w-4" />
            <span>Save Preferences</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
