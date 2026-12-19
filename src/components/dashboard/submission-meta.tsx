import { ExternalLink, GitBranch, Clock } from 'lucide-react';
import { formatRelativeDate } from '@/lib/utils/date';

interface SubmissionMetaProps {
  liveUrl: string;
  repoUrl: string;
  updatedAt: string;
}

export function SubmissionMeta({
  liveUrl,
  repoUrl,
  updatedAt,
}: SubmissionMetaProps) {
  return (
    <div className="flex flex-wrap items-center gap-3 text-xs">
      <a
        href={liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 font-medium text-zinc-800 hover:bg-zinc-100"
      >
        <ExternalLink className="h-3.5 w-3.5 text-red-600" />
        <span>Live Deployment</span>
      </a>

      <a
        href={repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 font-medium text-zinc-800 hover:bg-zinc-100"
      >
        <GitBranch className="h-3.5 w-3.5 text-zinc-600" />
        <span>GitHub Repo</span>
      </a>

      <span className="inline-flex items-center gap-1 text-zinc-400">
        <Clock className="h-3.5 w-3.5" />
        <span>Updated {formatRelativeDate(updatedAt)}</span>
      </span>
    </div>
  );
}
