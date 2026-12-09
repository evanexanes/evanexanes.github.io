/*
Program name : SkillList.jsx
Description  : Grouped list of tool and skill chips for the About section.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-05

History
Date          Description                       Programmer name
2026-12-05    Initial Implementation            EPPE
2026-12-10    Redesign 2: one token block       EPPE
*/

import { skills as defaultSkills, SKILL_GROUPS } from '../data/skills.js';

/* Renders tool chips grouped under the four ordered skill group headings. */
export default function SkillList({
  skills = defaultSkills,
  groups = SKILL_GROUPS,
}) {
  return (
    /* Grouped skill chips container. */
    <div className="flex flex-col gap-[14px]">
      {groups.map((group) => {
        const groupSkills = skills.filter((skill) => skill.group === group.slug);
        if (!groupSkills.length) return null;

        return (
          <div key={group.slug}>
            <p className="text-muted text-[14px] font-semibold mb-[6px] max-w-[64ch]">
              {group.label}
            </p>
            <ul className="flex flex-wrap gap-2 list-none">
              {groupSkills.map((skill) => (
                <li
                  key={skill.slug}
                  className="inline-flex items-center px-[11px] py-[5px] rounded-full bg-page border border-line text-ink text-[14px] leading-[1.35] max-w-[64ch]"
                >
                  {skill.label}
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
