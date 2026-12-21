'use client';

import Image from 'next/image';
import { ArrowUp, Mail } from 'lucide-react';

const EMBERS = [
  { left: '12%', top: '28%', size: 3, color: '#ff7a45', fx: '8px', fy: '-14px', dur: '7s', delay: '0s' },
  { left: '22%', top: '62%', size: 2.5, color: '#e11d2e', fx: '-6px', fy: '-12px', dur: '9s', delay: '1.2s' },
  { left: '29%', top: '44%', size: 4, color: '#ffb347', fx: '5px', fy: '-18px', dur: '8s', delay: '0.5s' },
  { left: '36%', top: '76%', size: 3, color: '#ff5c45', fx: '-8px', fy: '-10px', dur: '10s', delay: '2s' },
  { left: '42%', top: '22%', size: 2.5, color: '#ffb347', fx: '6px', fy: '-15px', dur: '7.5s', delay: '0.8s' },
  { left: '48%', top: '68%', size: 3, color: '#e11d2e', fx: '-5px', fy: '-12px', dur: '11s', delay: '1.6s' },
  { left: '56%', top: '34%', size: 2.5, color: '#ff7a45', fx: '9px', fy: '-16px', dur: '8.5s', delay: '0.3s' },
  { left: '61%', top: '80%', size: 4, color: '#ffb347', fx: '-6px', fy: '-14px', dur: '9.5s', delay: '2.4s' },
  { left: '68%', top: '26%', size: 3, color: '#e11d2e', fx: '7px', fy: '-12px', dur: '7.2s', delay: '1s' },
  { left: '74%', top: '60%', size: 3.5, color: '#ff7a45', fx: '-8px', fy: '-18px', dur: '10.5s', delay: '0.6s' },
  { left: '84%', top: '24%', size: 4, color: '#ffb347', fx: '6px', fy: '-14px', dur: '8.2s', delay: '1.8s' },
  { left: '89%', top: '70%', size: 3, color: '#e11d2e', fx: '-5px', fy: '-16px', dur: '9.2s', delay: '0.2s' },
  { left: '94%', top: '42%', size: 3, color: '#ffb347', fx: '-7px', fy: '-12px', dur: '7.8s', delay: '1.4s' },
  { left: '16%', top: '82%', size: 2.5, color: '#ff7a45', fx: '5px', fy: '-10px', dur: '10s', delay: '2.1s' },
];

const LEGAL_LINKS = [
  { label: 'About', href: 'https://www.nexlevr.app/about' },
  { label: 'Cookie Policy', href: 'https://www.nexlevr.app/cookie-policy' },
  { label: 'Privacy Policy', href: 'https://www.nexlevr.app/privacy-policy' },
  { label: 'Terms of Service', href: 'https://www.nexlevr.app/terms-of-service' },
];

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 11v5M8 8v.01M12 16v-5m0 0c0-1.1.9-2 2-2s2 .9 2 2v5" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L4 20l1-4.3A8.5 8.5 0 1 1 21 11.5Z" />
      <path d="M9.5 9.5c.3 1.8 2.2 3.7 4 4l1.2-1.2 1.8.8-.8 1.8c-2.5.3-6.5-3.7-6.2-6.2l1.8-.8.8 1.8-1.2 1.2" />
    </svg>
  );
}

export function NexlevrFooter() {
  return (
    <footer className="nexlevr-footer-backdrop relative z-10 mt-20 overflow-hidden border-t border-[var(--border-subtle)] px-6 pb-8 pt-20 sm:px-10">
      {/* Ambient floating embers */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {EMBERS.map((e, idx) => (
          <span
            key={idx}
            className="nexlevr-ember absolute rounded-full"
            style={
              {
                left: e.left,
                top: e.top,
                width: `${e.size}px`,
                height: `${e.size}px`,
                backgroundColor: e.color,
                boxShadow: `0 0 8px 2px ${e.color}`,
                '--fx': e.fx,
                '--fy': e.fy,
                '--dur': e.dur,
                '--delay': e.delay,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-[1280px]">
        <div className="flex flex-col items-start justify-between gap-12 lg:flex-row lg:items-center">
          {/* Left column */}
          <div className="relative max-w-xl pl-5 sm:pl-6">
            <span
              aria-hidden="true"
              className="absolute left-0 top-1 h-20 w-[2px] rounded-full bg-gradient-to-b from-transparent via-[var(--accent)] to-transparent"
            />

            <h2 className="text-[clamp(28px,3.2vw,42px)] font-bold leading-[1.12] tracking-[-0.03em] text-[var(--ink)]">
              We turn AI into{' '}
              <span className="text-[var(--accent)]">
                business
                <br className="hidden sm:inline" /> advantage.
              </span>
            </h2>

            <div className="mt-5 inline-flex items-center gap-2.5 text-sm font-medium text-[var(--ink-muted)]">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
              </span>
              <span>Taking on new projects</span>
            </div>

            {/* Social icon row */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              {[
                { label: 'Instagram', href: 'https://www.instagram.com/nexlevr', icon: <InstagramIcon /> },
                { label: 'LinkedIn', href: 'https://www.linkedin.com/company/nexlevr', icon: <LinkedInIcon /> },
                { label: 'WhatsApp', href: 'https://www.nexlevr.app', icon: <WhatsAppIcon /> },
                { label: 'Email', href: 'mailto:zenzhub2025@gmail.com', icon: <Mail className="h-[18px] w-[18px]" /> },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={item.label}
                  className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--accent-ring)] bg-[var(--surface)]/50 text-[var(--ink)] backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)] hover:shadow-[0_6px_20px_-6px_var(--accent-glow)]"
                >
                  {item.icon}
                </a>
              ))}
            </div>

            {/* Legal links */}
            <nav
              aria-label="Footer navigation"
              className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-[var(--ink-muted)] sm:text-sm"
            >
              {LEGAL_LINKS.map((link, index) => (
                <span key={link.label} className="inline-flex items-center gap-4">
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[var(--ink)]"
                  >
                    {link.label}
                  </a>
                  {index < LEGAL_LINKS.length - 1 ? (
                    <span
                      aria-hidden="true"
                      className="h-3.5 w-px bg-[var(--border-strong)]"
                    />
                  ) : null}
                </span>
              ))}
            </nav>
          </div>

          {/* Right column: chained red anchor emblem */}
          <div className="relative mx-auto flex h-60 w-60 shrink-0 items-center justify-center lg:mx-0 lg:mr-8 lg:h-72 lg:w-72">
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(255,60,30,0.28)_0%,rgba(225,29,46,0.12)_45%,transparent_75%)] blur-2xl"
            />
            <Image
              src="/nexlevr-anchor.png"
              alt="Nexlevr Anchor Emblem"
              width={240}
              height={294}
              className="relative h-48 w-auto object-contain drop-shadow-[0_12px_32px_rgba(225,29,46,0.45)] lg:h-60"
            />
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-6 text-[13px] font-medium text-[var(--ink-muted)]">
          <p>© 2026 Nexlevr. Building what’s next.</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--ink)]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
