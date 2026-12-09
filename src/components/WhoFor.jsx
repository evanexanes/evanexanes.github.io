/*
Program name : WhoFor.jsx
Description  : Text-only audience fit and exclusions section on Home.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-05

History
Date          Description                       Programmer name
2026-12-05    Initial Implementation            EPPE
2026-12-05    Wire four scene images            EPPE
2026-12-10    Redesign 2: one token block       EPPE
2026-12-10    Drop scene photos, text only      EPPE
*/

import { homeCopy } from '../data/homeCopy.js';

/* Renders who the Website Fix fits and what it excludes, text only. */
export default function WhoFor({ copy = homeCopy.whoFor }) {
  return (
    /* Audience fit and exclusions section without scene photographs. */
    <section
      id="who-for"
      className="bg-page border-t border-line py-16 lg:py-24"
    >
      <div className="w-full max-w-[1200px] mx-auto px-6 max-[560px]:px-4">
        <h2 className="font-display font-semibold text-ink leading-[1.15] text-[clamp(1.625rem,2.6vw,2.125rem)] max-w-[28ch] mb-6">
          {copy.h2}
        </h2>
        <div className="grid grid-cols-2 max-[820px]:grid-cols-1 gap-8 lg:gap-12 items-start">
          <p className="text-ink text-[17px] leading-[1.6] max-w-[54ch]">{copy.body}</p>
          <p className="bg-surface border border-line rounded-card p-6 text-muted text-[16px] leading-[1.6] max-w-[54ch]">
            {copy.not}
          </p>
        </div>
      </div>
    </section>
  );
}
