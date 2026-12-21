import { MessageSquareQuote } from 'lucide-react';
import type { SubmissionStatus } from '@/types/database';

export function FeedbackBanner({
  status,
  feedback,
}: {
  status: SubmissionStatus;
  feedback: string;
}) {
  if (!feedback.trim()) return null;

  const isRevision = status === 'needs_revision';

  return (
    <div
      className={`rounded-2xl border p-4 text-xs ${
        isRevision
          ? 'border-rose-500/30 bg-rose-500/10'
          : 'border-[var(--win-box-border)] bg-[var(--win-box-bg)]'
      }`}
    >
      <p
        className={`flex items-center gap-1.5 font-bold uppercase tracking-[0.14em] ${
          isRevision ? 'text-rose-500' : 'text-[var(--accent)]'
        }`}
      >
        <MessageSquareQuote className="h-3.5 w-3.5" />
        <span>
          {isRevision ? 'Action Needed · Reviewer Feedback' : 'Reviewer Feedback'}
        </span>
      </p>
      <p className="mt-1.5 leading-relaxed text-[var(--ink)]">{feedback}</p>
    </div>
  );
}
