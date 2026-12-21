'use client';

import { useState } from 'react';
import { Check, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { buildLinkedInPostText } from '@/lib/share/linkedin-post';

export function SharePostButton({
  taskTitle,
  liveUrl,
  repoUrl,
}: {
  taskTitle: string;
  liveUrl: string;
  repoUrl: string;
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    const text = buildLinkedInPostText({ taskTitle, liveUrl, repoUrl });
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <Button type="button" variant="outline" size="sm" onClick={handleCopy}>
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-emerald-500" />
          <span>Post Copied</span>
        </>
      ) : (
        <>
          <Share2 className="h-3.5 w-3.5" />
          <span>Copy LinkedIn Post</span>
        </>
      )}
    </Button>
  );
}
