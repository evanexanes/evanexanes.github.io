/*
Program name : AboutSkills.jsx
Description  : About section introducing Evan, tools used and portrait photograph.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-05

History
Date          Description                       Programmer name
2026-12-05    Initial Implementation            EPPE
2026-12-10    Redesign 2: one token block       EPPE
*/

import { homeCopy } from '../data/homeCopy.js';
import { skills as defaultSkills, SKILL_GROUPS } from '../data/skills.js';
import SkillList from './SkillList.jsx';

/* Renders the About summary, grouped tool chips, About link and portrait. */
export default function AboutSkills({
  copy = homeCopy.about,
  skills = defaultSkills,
  groups = SKILL_GROUPS,
}) {
  return (
    /* About and tools section with portrait and grouped skill chips. */
    <section
      id="about"
      className="bg-surface border-y border-line py-[84px] max-[560px]:py-[56px]"
    >
      <div className="w-full max-w-[1200px] mx-auto px-6 max-[560px]:px-4">
        <div className="grid grid-cols-[minmax(0,1fr)_280px] max-[720px]:grid-cols-1 gap-12 max-[720px]:gap-6 items-start">
          <div className="min-w-0">
            <h2 className="font-display font-semibold text-ink leading-[1.15] text-[clamp(1.625rem,2.6vw,2.125rem)] max-w-[28ch] mb-4">
              {copy.h2}
            </h2>
            <p className="text-ink mb-4 max-w-[64ch]">{copy.body1}</p>
            <p className="text-ink mb-4 max-w-[64ch]">{copy.body2}</p>

            <div className="mt-6 mb-5">
              <h3 className="font-display font-semibold text-ink text-[1.25rem] leading-[1.15] mb-[14px]">
                {copy.skillsH3}
              </h3>
              <SkillList skills={skills} groups={groups} />
            </div>

            <a
              href={copy.href}
              className="inline-flex items-center min-h-[44px] font-semibold text-denim hover:text-denim-hover underline underline-offset-[3px] decoration-1 transition-colors duration-150 focus-visible:outline-[3px] focus-visible:outline-denim focus-visible:outline-offset-2 focus-visible:rounded-control"
            >
              {copy.link}
            </a>
          </div>

          <figure className="w-full rounded-card overflow-hidden border border-line bg-page max-[720px]:order-first max-[720px]:max-w-[280px]">
            <img
              src="assets/evan-exanes-portrait-720.webp"
              width={720}
              height={900}
              alt="Portrait of Evan Exanes"
              loading="lazy"
              className="w-full h-auto object-cover block"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
