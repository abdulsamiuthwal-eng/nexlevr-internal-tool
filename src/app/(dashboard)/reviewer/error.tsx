'use client';

import { AlertTriangle, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function ReviewerError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <Card className="mx-auto max-w-xl">
      <CardContent className="flex flex-col items-center py-12 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-500/10 text-rose-500">
          <AlertTriangle className="h-6 w-6" />
        </div>
        <h2 className="mt-4 text-xl font-bold text-[var(--ink)]">
          Could not load Reviewer Console
        </h2>
        <p className="mt-1.5 text-sm text-[var(--ink-muted)]">
          {error.message || 'An unexpected error occurred while loading cohort data.'}
        </p>
        <Button
          type="button"
          variant="secondary"
          onClick={reset}
          className="mt-6"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Try Again</span>
        </Button>
      </CardContent>
    </Card>
  );
}
