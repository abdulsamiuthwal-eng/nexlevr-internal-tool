'use client';

import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { CharacterCount } from '@/components/ui/character-count';
import { MAX_SUBMISSION_NOTES_LENGTH } from '@/lib/constants';
import { UrlHint } from './url-hint';

interface SubmissionFormFieldsProps {
  taskId: string;
  liveUrl: string;
  repoUrl: string;
  notes: string;
  onLiveUrlChange: (val: string) => void;
  onRepoUrlChange: (val: string) => void;
  onNotesChange: (val: string) => void;
}

export function SubmissionFormFields({
  taskId,
  liveUrl,
  repoUrl,
  notes,
  onLiveUrlChange,
  onRepoUrlChange,
  onNotesChange,
}: SubmissionFormFieldsProps) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1">
          <Input
            id={`live-url-${taskId}`}
            type="url"
            label="Live Deployment URL"
            placeholder="https://your-app.vercel.app"
            value={liveUrl}
            onChange={(e) => onLiveUrlChange(e.target.value)}
            required
          />
          <UrlHint example="https://nexlevr-tool.vercel.app" />
        </div>

        <div className="space-y-1">
          <Input
            id={`repo-url-${taskId}`}
            type="url"
            label="GitHub Repo URL"
            placeholder="https://github.com/you/repo"
            value={repoUrl}
            onChange={(e) => onRepoUrlChange(e.target.value)}
            required
          />
          <UrlHint example="https://github.com/username/project" />
        </div>
      </div>

      <div className="space-y-1">
        <Textarea
          id={`notes-${taskId}`}
          label="Notes / What You Built (Optional)"
          placeholder="Briefly share key features, stack, or anything the reviewer should check..."
          maxLength={MAX_SUBMISSION_NOTES_LENGTH}
          value={notes}
          onChange={(e) => onNotesChange(e.target.value)}
        />
        <CharacterCount current={notes.length} max={MAX_SUBMISSION_NOTES_LENGTH} />
      </div>
    </div>
  );
}
