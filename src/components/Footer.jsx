/*
Program name : Footer.jsx
Description  : Home footer band displaying name and navigation links.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-05

History
Date          Description                       Programmer name
2026-12-05    Initial Implementation            EPPE
2026-12-05    Ensure 44px link target width     EPPE
*/

import { homeCopy } from '../data/homeCopy.js';

/* Renders the Home site footer with author name and flat link list. */
export default function Footer({ copy = homeCopy.footer }) {
  return (
    /* Home footer band on dark denim gradient. */
    <footer className="bg-footer-solid bg-[image:var(--grad-footer)] text-on-brand py-9">
      <div className="w-full max-w-[1200px] mx-auto px-6 max-[560px]:px-4 flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <span className="font-display font-semibold text-on-brand text-[1.0625rem]">
          {copy.name}
        </span>
        <ul className="flex flex-wrap list-none gap-x-4 gap-y-1">
          {copy.links.map((link) => (
            <li key={link.slug} className="max-w-[64ch]">
              <a
                href={link.href}
                className="inline-flex items-center min-h-[44px] min-w-[44px] text-on-brand hover:text-on-brand-soft text-[15px] underline underline-offset-[3px] transition-colors duration-150 focus-visible:outline-[3px] focus-visible:outline-on-brand focus-visible:outline-offset-2 focus-visible:rounded-lg"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
