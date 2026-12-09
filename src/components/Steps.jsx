/*
Program name : Steps.jsx
Description  : Six-step 14-day Website Fix timeline and payment acceptance term.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-05

History
Date          Description                       Programmer name
2026-12-05    Initial Implementation            EPPE
2026-12-09    Add 14-day restore note           EPPE
2026-12-10    Redesign 2: one token block       EPPE
2026-12-10    Use surface band and deck href    EPPE
*/

import { homeCopy } from '../data/homeCopy.js';
import { steps as defaultSteps } from '../data/steps.js';

/* Renders the ordered 14-day process timeline and the acceptance protection box. */
export default function Steps({ copy = homeCopy.steps, items = defaultSteps }) {
  return (
    /* Process timeline and payment acceptance term section. */
    <section
      id="steps"
      className="bg-surface border-t border-line py-16 lg:py-24"
    >
      <div className="w-full max-w-[1200px] mx-auto px-6 max-[560px]:px-4">
        <div className="mb-9">
          <h2 className="font-display font-semibold text-ink leading-[1.15] text-[clamp(1.625rem,2.6vw,2.125rem)] max-w-[28ch] mb-3">
            {copy.h2}
          </h2>
          <p className="text-muted max-w-[64ch]">{copy.intro}</p>
        </div>

        <div className="grid grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] max-[900px]:grid-cols-1 gap-12 max-[900px]:gap-7 items-start">
          <ol className="relative list-none max-w-[78ch] mb-0 before:content-[''] before:absolute before:left-[7px] before:top-3 before:bottom-3 before:w-[1px] before:bg-line">
            {items.map((step) => (
              <li
                key={step.slug}
                className="relative grid grid-cols-[156px_minmax(0,1fr)] max-[720px]:grid-cols-1 gap-5 max-[720px]:gap-1 py-[14px] pl-7 border-b border-line last:border-b-0 max-w-[64ch] before:content-[''] before:absolute before:left-[3px] before:top-[22px] before:w-[9px] before:h-[9px] before:rounded-full before:bg-denim before:border-2 before:border-surface"
              >
                <div className="font-display font-semibold text-ink">{step.when}</div>
                <div className="text-ink">{step.what}</div>
              </li>
            ))}
          </ol>

          {/* Payment term, then the 14-day restore term with a link to the full Services questions. */}
          <div className="max-w-[66ch] p-6 bg-page border border-line rounded-card text-ink">
            <p className="mb-3">{copy.term}</p>
            <p className="mb-0">
              {copy.restore}{' '}
              <a
                href={copy.restoreHref}
                className="text-denim hover:text-denim-hover underline underline-offset-[3px] decoration-1 transition-colors duration-150 focus-visible:outline-[3px] focus-visible:outline-denim focus-visible:outline-offset-2 focus-visible:rounded-control"
              >
                {copy.restoreLink}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
