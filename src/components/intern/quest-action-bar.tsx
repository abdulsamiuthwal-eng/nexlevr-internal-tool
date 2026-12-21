import { Lock, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function QuestActionBar({
  unlocked,
  onStartSubmit,
}: {
  unlocked: boolean;
  onStartSubmit: () => void;
}) {
  if (!unlocked) {
    return (
      <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-tint)] px-4 py-2 text-xs font-bold text-[var(--ink-soft)]">
        <Lock className="h-3.5 w-3.5" />
        <span>Approve previous quest to unlock</span>
      </div>
    );
  }

  return (
    <Button type="button" variant="secondary" onClick={onStartSubmit}>
      <Send className="h-4 w-4" />
      <span>Submit Quest</span>
    </Button>
  );
}
