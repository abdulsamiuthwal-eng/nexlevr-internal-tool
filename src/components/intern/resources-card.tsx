import { ArrowUpRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const RESOURCES = [
  {
    type: 'Free course',
    title: 'Next.js Learn',
    description: 'Official hands-on course for the framework powering this tool.',
    href: 'https://nextjs.org/learn',
  },
  {
    type: 'Free platform',
    title: 'Supabase Docs',
    description: 'Guides for Auth, PostgreSQL, and Row Level Security.',
    href: 'https://supabase.com/docs',
  },
  {
    type: 'Free tool',
    title: 'Vercel Templates',
    description: 'Starter projects you can deploy globally in minutes.',
    href: 'https://vercel.com/templates',
  },
];

export function ResourcesCard() {
  return (
    <section id="resources-section" className="scroll-mt-28 space-y-4">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
          Learn Before You Build
        </p>
        <h2 className="mt-1 text-2xl font-bold tracking-[-0.03em] text-[var(--ink)]">
          Resources for this role
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {RESOURCES.map((item) => (
          <a
            key={item.title}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group block"
          >
            <Card className="h-full transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-[var(--accent-ring)]">
              <CardContent className="flex h-full flex-col justify-between gap-4 p-5 sm:p-6">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--ink-soft)]">
                    {item.type}
                  </p>
                  <h3 className="mt-1.5 text-lg font-bold tracking-[-0.02em] text-[var(--ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                    {item.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[var(--accent)]">
                  <span>Open resource</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </CardContent>
            </Card>
          </a>
        ))}
      </div>
    </section>
  );
}
