/*
Program name : Footer.jsx
Description  : One-line site footer with the promise, four links and copyright.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-05

History
Date          Description                       Programmer name
2026-12-05    Initial Implementation            EPPE
2026-12-05    Ensure 44px link target width     EPPE
2026-12-10    Redesign 2: one token block       EPPE
2026-12-10    One line, shared copy, no props   EPPE
*/

import { siteCopy } from '../data/siteCopy.js';

/* Renders the footer: the working promise, the four links and the copyright. */
export default function Footer() {
  const { line, links, copyright } = siteCopy.footer;
  return (
    /* Footer on the page colour with a hairline above. */
    <footer className="bg-page border-t border-line py-6">
      <div className="w-full max-w-[1200px] mx-auto px-6 max-[560px]:px-4 flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
        <p className="text-muted text-[15px] max-w-[64ch]">{line}</p>
        <ul className="flex flex-wrap list-none gap-x-4 gap-y-1">
          {links.map((link) => (
            <li key={link.slug}>
              <a
                href={link.href}
                className="inline-flex items-center min-h-[44px] min-w-[44px] text-ink hover:text-denim text-[15px] underline underline-offset-[3px] transition-colors duration-150 focus-visible:outline-[3px] focus-visible:outline-denim focus-visible:outline-offset-2 focus-visible:rounded-control"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="text-muted text-[15px] w-full">{copyright}</p>
      </div>
    </footer>
  );
}
