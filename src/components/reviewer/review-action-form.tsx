'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AlertTriangle, CheckCircle2, RotateCcw, X } from 'lucide-react';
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
  const [status, setStatus] = useState<SubmissionStatus>(currentStatus);
  const [confirmDecision, setConfirmDecision] = useState<
    'approved' | 'needs_revision' | null
  >(null);
  const [submitting, setSubmitting] = useState<
    'approved' | 'needs_revision' | null
  >(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (!confirmDecision) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && submitting === null) {
        setConfirmDecision(null);
      }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [confirmDecision, submitting]);

  function openConfirmation(decision: 'approved' | 'needs_revision') {
    setError('');
    setSuccess('');

    if (decision === 'needs_revision' && !feedback.trim()) {
      setError('Please write clear feedback before requesting revisions.');
      return;
    }

    setConfirmDecision(decision);
  }

  async function handleConfirm() {
    if (!confirmDecision) return;
    const decision = confirmDecision;
    setSubmitting(decision);
    setError('');

    try {
      const result = await submitReviewDecision(submissionId, {
        status: decision,
        reviewer_feedback: feedback.trim(),
      });

      if (!result.ok) {
        setError(result.error ?? 'Could not save review decision.');
        setConfirmDecision(null);
        return;
      }

      setStatus(decision);
      setConfirmDecision(null);
      setSuccess(
        decision === 'approved'
          ? 'Quest approved! Intern XP and unlock state updated.'
          : 'Revision requested and feedback sent to the intern.'
      );
      router.refresh();
      onSuccess?.();
    } catch {
      setError('Network error while saving review decision.');
      setConfirmDecision(null);
    } finally {
      setSubmitting(null);
    }
  }

  const isFinalized = status !== 'pending';

  return (
    <div className="space-y-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)]/90 p-4">
      {error ? <Alert variant="error">{error}</Alert> : null}
      {success ? <Alert variant="success">{success}</Alert> : null}

      {isFinalized ? (
        <div
          className="rounded-xl border p-3.5 text-xs"
          style={{
            background: 'var(--win-box-bg)',
            borderColor: 'var(--win-box-border)',
          }}
        >
          <p className="font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
            {status === 'approved'
              ? 'Decision Recorded · Approved'
              : 'Decision Recorded · Revision Requested'}
          </p>
          {feedback.trim() ? (
            <p className="mt-1.5 leading-relaxed text-[var(--ink)]">
              {feedback}
            </p>
          ) : null}
        </div>
      ) : (
        <>
          <div className="space-y-1">
            <Textarea
              id={`review-feedback-${submissionId}`}
              label="Reviewer Feedback"
              placeholder="Share what worked well or specific improvements required for approval..."
              maxLength={MAX_SUBMISSION_NOTES_LENGTH}
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
            />
            <CharacterCount
              current={feedback.length}
              max={MAX_SUBMISSION_NOTES_LENGTH}
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <Button
              type="button"
              variant="secondary"
              disabled={submitting !== null}
              onClick={() => openConfirmation('approved')}
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>Approve Quest</span>
            </Button>

            <Button
              type="button"
              variant="outline"
              disabled={submitting !== null}
              onClick={() => openConfirmation('needs_revision')}
            >
              <RotateCcw className="h-4 w-4 text-rose-500" />
              <span>Request Revision</span>
            </Button>
          </div>
        </>
      )}

      {confirmDecision ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={`confirm-title-${submissionId}`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
        >
          <div className="animate-popover-in w-full max-w-md rounded-[24px] border border-[var(--border-strong)] bg-[var(--surface)] p-6 shadow-[0_24px_60px_-18px_rgba(0,0,0,0.6)]">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[var(--win-box-bg)] text-[var(--accent)]">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div>
                  <h4
                    id={`confirm-title-${submissionId}`}
                    className="text-base font-bold text-[var(--ink)]"
                  >
                    {confirmDecision === 'approved'
                      ? 'Confirm Quest Approval'
                      : 'Confirm Revision Request'}
                  </h4>
                  <p className="text-xs text-[var(--ink-muted)]">
                    Are you sure? This will update the intern&apos;s status.
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close confirmation"
                disabled={submitting !== null}
                onClick={() => setConfirmDecision(null)}
                className="rounded-full p-1 text-[var(--ink-soft)] hover:bg-[var(--surface-tint)] hover:text-[var(--ink)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-2.5">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={submitting !== null}
                onClick={() => setConfirmDecision(null)}
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                isLoading={submitting === confirmDecision}
                onClick={handleConfirm}
              >
                {confirmDecision === 'approved'
                  ? 'Yes, Approve Quest'
                  : 'Yes, Request Revision'}
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
