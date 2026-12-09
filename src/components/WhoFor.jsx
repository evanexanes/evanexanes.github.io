/*
Program name : WhoFor.jsx
Description  : Hairline-divided fit and exclusion summary on Home without scene photos.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-05

History
Date          Description                       Programmer name
2026-12-05    Initial Implementation            EPPE
2026-12-05    Wire four scene images            EPPE
2026-12-10    Redesign 2: one token block       EPPE
2026-12-10    Drop scene photos, text only      EPPE
2026-12-10    Hairline fit vs exclusions split  EPPE
*/

import { homeCopy } from '../data/homeCopy.js';

/* Renders who the Website Fix fits and what it excludes cleanly on white with hairlines. */
export default function WhoFor({ copy = homeCopy.whoFor }) {
  return (
    <section
      id="who-for"
      className="bg-surface border-t border-line py-16 lg:py-24"
    >
      <div className="w-full max-w-[1200px] mx-auto px-6 max-[560px]:px-4">
        <h2 className="font-display font-medium text-ink leading-[1.15] text-[clamp(1.75rem,2.8vw,2.35rem)] max-w-[26ch] mb-8">
          {copy.h2}
        </h2>
        <div className="border-t border-line pt-7 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-start">
          <div className="min-w-0">
            <h3 className="font-display font-medium text-denim text-[1.15rem] mb-2">{copy.fitLabel}</h3>
            <p className="text-ink text-[17px] leading-[1.6] max-w-[54ch] m-0">{copy.body}</p>
          </div>
          <div className="min-w-0 md:border-l md:border-line md:pl-8">
            <h3 className="font-display font-medium text-muted text-[1.15rem] mb-2">{copy.notLabel}</h3>
            <p className="text-muted text-[16px] leading-[1.6] max-w-[54ch] m-0">{copy.not}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
