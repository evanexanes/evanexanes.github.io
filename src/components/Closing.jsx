/*
Program name : Closing.jsx
Description  : Closing booking card, write-first line and profile links.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-05

History
Date          Description                       Programmer name
2026-12-05    Initial Implementation            EPPE
2026-12-05    Ensure 44px link target width     EPPE
2026-12-06    Replace form slot with link       EPPE
2026-12-07    Squash for launch                 EPPE
2026-12-10    Redesign 2: one token block       EPPE
*/

import { homeCopy } from '../data/homeCopy.js';
import BookButton from './BookButton.jsx';

/* Renders the closing call-to-action card, the write-first line and profile links. */
export default function Closing({ copy = homeCopy.closing }) {
  return (
    /* Closing booking card, write-first line and secondary profile links. */
    <section
      id="contact"
      className="bg-page pt-[72px] pb-[88px] max-[560px]:py-[56px]"
    >
      <div className="w-full max-w-[1200px] mx-auto px-6 max-[560px]:px-4">
        <div className="bg-denim text-on-denim rounded-card p-[clamp(28px,4.5vw,56px)] min-[900px]:grid min-[900px]:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] min-[900px]:gap-x-[56px]">
          <h2 className="font-display font-semibold leading-[1.15] text-[clamp(1.625rem,2.6vw,2.125rem)] max-w-[28ch] text-on-denim mb-4 min-[900px]:col-start-1">
            {copy.h2}
          </h2>
          <p className="text-on-denim mb-[22px] max-w-[64ch] min-[900px]:col-start-1">
            {copy.body}
          </p>
          <ul className="list-disc pl-5 mb-7 flex flex-col gap-2 min-[900px]:col-start-2 min-[900px]:row-start-1 min-[900px]:row-span-4 min-[900px]:self-center min-[900px]:mb-0">
            {copy.bullets.map((bullet) => (
              <li key={bullet} className="text-on-denim max-w-[64ch]">
                {bullet}
              </li>
            ))}
          </ul>
          <div className="mb-6 min-[900px]:col-start-1">
            <BookButton placement="closing" />
          </div>
          <p className="pt-[18px] border-t border-on-denim/40 text-on-denim text-[15px] max-w-[64ch] min-[900px]:col-start-1">
            {copy.proof}
          </p>
        </div>

        {/* Points visitors who prefer to write first at the Contact page. */}
        <p className="mt-6 text-ink max-w-[64ch]">
          {copy.alt.before}
          <a
            href={copy.alt.href}
            className="inline-flex items-center min-h-[44px] font-semibold text-denim hover:text-denim-hover underline underline-offset-[3px] decoration-1 transition-colors duration-150 focus-visible:outline-[3px] focus-visible:outline-denim focus-visible:outline-offset-2 focus-visible:rounded-control"
          >
            {copy.alt.linkLabel}
          </a>
          {copy.alt.after}
        </p>

        <div className="mt-7 pt-5 border-t border-line flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="text-muted text-[15px] font-semibold">
            {copy.linksLabel}
          </span>
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 list-none">
            {copy.links.map((item) => (
              <li key={item.slug} className="max-w-[64ch]">
                <a
                  href={item.href}
                  className="inline-flex items-center min-h-[44px] min-w-[44px] text-[15px] font-semibold text-denim hover:text-denim-hover underline underline-offset-[3px] decoration-1 transition-colors duration-150 focus-visible:outline-[3px] focus-visible:outline-denim focus-visible:outline-offset-2 focus-visible:rounded-control"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
