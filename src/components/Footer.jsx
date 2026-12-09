/*
Program name : Footer.jsx
Description  : Two-tier dark charcoal site footer with wordmark, promise, icon contact links and copyright row.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-05

History
Date          Description                       Programmer name
2026-12-05    Initial Implementation            EPPE
2026-12-05    Ensure 44px link target width     EPPE
2026-12-10    Redesign 2: one token block       EPPE
2026-12-10    One line, shared copy, no props   EPPE
2026-12-10    Dark charcoal 2-tier editorial ft EPPE
*/

import { siteCopy } from '../data/siteCopy.js';

/* Renders the small SVG icon matching email, linkedin or github links without decoration elsewhere. */
function ContactIcon({ slug }) {
  if (slug === 'email') {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    );
  }
  if (slug === 'linkedin') {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

/* Renders the deep-charcoal two-tier footer with wordmark, tagline, direct links and copyright utility row. */
export default function Footer() {
  const { line, links, copyright } = siteCopy.footer;
  const contactLinks = links.filter((l) => l.slug !== 'privacy');
  const utilityLinks = links.filter((l) => l.slug === 'privacy');

  return (
    <footer className="bg-footer-bg text-footer-ink border-t border-footer-line py-12 lg:py-14">
      <div className="w-full max-w-[1200px] mx-auto px-6 max-[560px]:px-4">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pb-8">
          <div className="min-w-0">
            <p className="font-display font-medium text-[1.35rem] leading-[1.2] text-footer-ink m-0">
              {siteCopy.logo}
            </p>
            <p className="mt-2 text-footer-muted text-[15px] leading-[1.55] max-w-[48ch] m-0">
              {line}
            </p>
          </div>

          <ul className="flex flex-wrap items-center list-none gap-x-6 gap-y-2 m-0 p-0">
            {contactLinks.map((link) => (
              <li key={link.slug}>
                <a
                  href={link.href}
                  className="inline-flex items-center gap-2 min-h-[44px] min-w-[44px] text-footer-ink hover:text-footer-muted text-[15px] no-underline hover:underline underline-offset-[4px] transition-colors duration-150 focus-visible:outline-[3px] focus-visible:outline-denim focus-visible:outline-offset-2 focus-visible:rounded-control"
                >
                  <ContactIcon slug={link.slug} />
                  <span>{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-footer-line pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[14px] text-footer-muted">
          <p className="m-0">{copyright}</p>
          <div className="flex flex-wrap items-center gap-5">
            {utilityLinks.map((link) => (
              <a
                key={link.slug}
                href={link.href}
                className="inline-flex items-center min-h-[44px] min-w-[44px] text-footer-muted hover:text-footer-ink text-[14px] no-underline hover:underline underline-offset-[4px] transition-colors duration-150 focus-visible:outline-[3px] focus-visible:outline-denim focus-visible:outline-offset-2 focus-visible:rounded-control"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
