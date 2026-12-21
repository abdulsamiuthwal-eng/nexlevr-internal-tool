'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Send } from 'lucide-react';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { submitQuest, updateSubmission } from '@/lib/client/submissions';
import { isValidHttpUrl } from '@/lib/validators/url';
import type { Submission } from '@/types/database';
import { SubmissionFormFields } from './submission-form-fields';

interface SubmissionFormProps {
  taskId: string;
  existing?: Submission | null;
  onCancel?: () => void;
  onSuccess?: () => void;
}

export function SubmissionForm({
  taskId,
  existing,
  onCancel,
  onSuccess,
}: SubmissionFormProps) {
  const router = useRouter();
  const [liveUrl, setLiveUrl] = useState(existing?.live_url ?? '');
  const [repoUrl, setRepoUrl] = useState(existing?.repo_url ?? '');
  const [notes, setNotes] = useState(existing?.notes ?? '');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!isValidHttpUrl(liveUrl)) {
      setError('Please enter a valid http/https Live Deployment URL.');
      return;
    }
    if (!isValidHttpUrl(repoUrl)) {
      setError('Please enter a valid http/https GitHub Repository URL.');
      return;
    }

    setIsSubmitting(true);
    try {
      const result = existing
        ? await updateSubmission(existing.id, {
            live_url: liveUrl.trim(),
            repo_url: repoUrl.trim(),
            notes: notes.trim(),
          })
        : await submitQuest({
            task_id: taskId,
            live_url: liveUrl.trim(),
            repo_url: repoUrl.trim(),
            notes: notes.trim(),
          });

      if (!result.ok) {
        setError(result.error ?? 'Could not save submission.');
        setIsSubmitting(false);
        return;
      }

      setSuccess(
        existing
          ? 'Submission updated and sent back for review!'
          : 'Quest submitted! Awaiting reviewer evaluation.'
      );
      router.refresh();
      onSuccess?.();
    } catch {
      setError('Network error while saving submission.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-5"
    >
      {error ? <Alert variant="error">{error}</Alert> : null}
      {success ? <Alert variant="success">{success}</Alert> : null}

      <SubmissionFormFields
        taskId={taskId}
        liveUrl={liveUrl}
        repoUrl={repoUrl}
        notes={notes}
        onLiveUrlChange={setLiveUrl}
        onRepoUrlChange={setRepoUrl}
        onNotesChange={setNotes}
      />

      <div className="flex flex-wrap items-center gap-2.5 pt-1">
        <Button type="submit" variant="secondary" isLoading={isSubmitting}>
          <Send className="h-4 w-4" />
          <span>{existing ? 'Save & Resubmit' : 'Submit Quest'}</span>
        </Button>
        {onCancel ? (
          <Button
            type="button"
            variant="ghost"
            disabled={isSubmitting}
            onClick={onCancel}
          >
            Cancel
          </Button>
        ) : null}
      </div>
    </form>
  );
}
