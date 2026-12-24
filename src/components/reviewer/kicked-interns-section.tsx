'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { RotateCcw, ShieldOff } from 'lucide-react';
import { Alert } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { EmptyState } from '@/components/ui/empty-state';
import { formatRelativeDate } from '@/lib/utils/date';
import type { KickedEmail } from '@/types/database';

export function KickedInternsSection({
  kickedEmails,
}: {
  kickedEmails: KickedEmail[];
}) {
  const router = useRouter();
  const [reinstatingEmail, setReinstatingEmail] = useState<string | null>(null);
  const [error, setError] = useState('');

  async function handleReinstate(email: string) {
    setReinstatingEmail(email);
    setError('');
    try {
      const res = await fetch('/api/reviewer/kick', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error ?? 'Could not reinstate email.');
        setReinstatingEmail(null);
        return;
      }
      router.refresh();
    } catch {
      setError('Network error while reinstating intern.');
    } finally {
      setReinstatingEmail(null);
    }
  }

  return (
    <Card>
      <CardHeader>
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-rose-500">
          Access Control
        </p>
        <CardTitle className="mt-1">Removed / Blocked Students</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        {error ? <Alert variant="error">{error}</Alert> : null}

        {kickedEmails.length === 0 ? (
          <EmptyState
            icon={ShieldOff}
            title="No removed students"
            description="Any intern kicked out from Active Interns will appear here with their blocked email. You can reinstate them anytime."
          />
        ) : (
          <div className="space-y-3">
            {kickedEmails.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--paper)]/85 p-4"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-bold text-[var(--ink)]">
                      {item.full_name || item.email}
                    </p>
                    {item.track ? (
                      <Badge className="text-[10px]">{item.track}</Badge>
                    ) : null}
                  </div>
                  <p className="text-xs text-[var(--ink-muted)]">{item.email}</p>
                  {item.reason ? (
                    <p className="text-xs text-rose-400">
                      Reason: {item.reason}
                    </p>
                  ) : null}
                  <p className="text-[11px] text-[var(--ink-soft)]">
                    Removed {formatRelativeDate(item.kicked_at)}
                  </p>
                </div>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  isLoading={reinstatingEmail === item.email}
                  disabled={reinstatingEmail !== null}
                  onClick={() => handleReinstate(item.email)}
                >
                  <RotateCcw className="h-3.5 w-3.5 text-emerald-500" />
                  <span>Give Another Chance</span>
                </Button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
