/*
Program name : WhoFor.jsx
Description  : Audience fit and exclusion band with four scene media slots.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-05

History
Date          Description                       Programmer name
2026-12-05    Initial Implementation            EPPE
*/

import { homeCopy } from '../data/homeCopy.js';

/* Empty picture slots representing small service business environments. */
const DEFAULT_SCENES = [
  { slug: 'clinic' },
  { slug: 'workshop' },
  { slug: 'cafe' },
  { slug: 'office' },
];

/* Renders who the Website Fix fits, what it excludes and four scene boxes. */
export default function WhoFor({ copy = homeCopy.whoFor, scenes = DEFAULT_SCENES }) {
  return (
    /* Audience fit and exclusions section. */
    <section
      id="who-for"
      className="bg-card border-y border-rule py-[80px] max-[560px]:py-[56px]"
    >
      <div className="w-full max-w-[1200px] mx-auto px-6 max-[560px]:px-4">
        <div className="mb-9">
          <h2 className="font-display font-semibold text-heading leading-[1.15] text-[clamp(1.625rem,2.6vw,2.125rem)] max-w-[28ch] mb-[14px]">
            {copy.h2}
          </h2>
          <p className="text-ink max-w-[64ch]">{copy.body}</p>
          <p className="mt-3 text-slate max-w-[64ch]">{copy.not}</p>
        </div>

        <div className="grid grid-cols-4 max-[900px]:grid-cols-2 gap-4 max-[560px]:gap-3">
          {scenes.map((scene) =>
            scene.src ? (
              <img
                key={scene.slug}
                src={scene.src}
                width={scene.width}
                height={scene.height}
                alt={scene.alt}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover rounded-2xl border border-rule block"
              />
            ) : (
              <div
                key={scene.slug}
                aria-hidden="true"
                className="aspect-[4/3] w-full flex items-center justify-center p-6 border-[1.5px] border-dashed border-border-ui rounded-2xl bg-bone"
              />
            )
          )}
        </div>
      </div>
    </section>
  );
}
