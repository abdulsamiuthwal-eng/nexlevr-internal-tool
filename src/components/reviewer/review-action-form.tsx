'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { CharacterCount } from '@/components/ui/character-count';
import { Textarea } from '@/components/ui/textarea';
import { submitReviewDecision } from '@/lib/client/reviews';
import { MAX_SUBMISSION_NOTES_LENGTH } from '@/lib/constants';
import type { SubmissionStatus } from '@/types/database';

interface ReviewActionFormProps {
  submissionId: string;
  initialFeedback: string;
  currentStatus: SubmissionStatus;
  onSuccess?: () => void;
}

export function ReviewActionForm({
  submissionId,
  initialFeedback,
  currentStatus,
  onSuccess,
}: ReviewActionFormProps) {
  const router = useRouter();
  const [feedback, setFeedback] = useState(initialFeedback);
  const [submitting, setSubmitting] = useState<'approved' | 'needs_revision' | null>(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function handleDecision(decision: 'approved' | 'needs_revision') {
    setError('');
    setSuccess('');

    if (decision === 'needs_revision' && !feedback.trim()) {
      setError('Please write clear feedback before requesting revisions.');
      return;
    }

    setSubmitting(decision);
    try {
      const result = await submitReviewDecision(submissionId, {
        status: decision,
        reviewer_feedback: feedback.trim(),
      });

      if (!result.ok) {
        setError(result.error ?? 'Could not save review decision.');
        return;
      }

      setSuccess(
        decision === 'approved'
          ? 'Quest approved! Intern XP and unlock state updated.'
          : 'Revision requested and feedback sent to the intern.'
      );
      router.refresh();
      onSuccess?.();
    } catch {
      setError('Network error while saving review decision.');
    } finally {
      setSubmitting(null);
    }
  }

  return (
    <div className="space-y-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)]/90 p-4">
      {error ? <Alert variant="error">{error}</Alert> : null}
      {success ? <Alert variant="success">{success}</Alert> : null}

      <div className="space-y-1">
        <Textarea
          id={`review-feedback-${submissionId}`}
          label="Reviewer Feedback"
          placeholder="Share what worked well or specific improvements required for approval..."
          maxLength={MAX_SUBMISSION_NOTES_LENGTH}
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
        />
        <CharacterCount current={feedback.length} max={MAX_SUBMISSION_NOTES_LENGTH} />
      </div>

      <div className="flex flex-wrap items-center gap-2.5 pt-1">
        <Button
          type="button"
          variant="secondary"
          isLoading={submitting === 'approved'}
          disabled={submitting !== null}
          onClick={() => handleDecision('approved')}
        >
          <CheckCircle2 className="h-4 w-4" />
          <span>{currentStatus === 'approved' ? 'Keep Approved' : 'Approve Quest'}</span>
        </Button>

        <Button
          type="button"
          variant="outline"
          isLoading={submitting === 'needs_revision'}
          disabled={submitting !== null}
          onClick={() => handleDecision('needs_revision')}
        >
          <RotateCcw className="h-4 w-4 text-rose-500" />
          <span>Request Revision</span>
        </Button>
      </div>
    </div>
  );
}
