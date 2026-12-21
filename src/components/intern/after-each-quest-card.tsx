import { Mail, Share2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export function AfterEachQuestCard() {
  return (
    <Card>
      <CardContent className="space-y-2.5 p-5">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
          After Each Quest
        </p>
        <p className="flex items-start gap-2 text-xs leading-relaxed text-[var(--ink-muted)]">
          <Share2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--ink-soft)]" />
          <span>
            Deploy your build, post it publicly, and tag{' '}
            <strong className="text-[var(--ink)]">Nexlevr</strong>.
          </span>
        </p>
        <p className="flex items-start gap-2 text-xs leading-relaxed text-[var(--ink-muted)]">
          <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--ink-soft)]" />
          <span>
            Email your live &amp; post links to{' '}
            <a
              href="mailto:zenzhub2025@gmail.com"
              className="font-bold text-[var(--ink)] underline decoration-[var(--accent-ring)] underline-offset-2"
            >
              zenzhub2025@gmail.com
            </a>
            .
          </span>
        </p>
      </CardContent>
    </Card>
  );
}
