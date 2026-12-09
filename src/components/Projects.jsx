/*
Program name : Projects.jsx
Description  : Projects section rendering interactive children or all static project cards.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-05

History
Date          Description                       Programmer name
2026-12-05    Initial Implementation            EPPE
2026-12-10    Redesign 2: one token block       EPPE
*/

import { homeCopy } from '../data/homeCopy.js';
import { projects as defaultProjects } from '../data/projects.js';
import ProjectCard from './ProjectCard.jsx';

/* Renders the Projects section, delegating to children or showing all curated cards. */
export default function Projects({
  copy = homeCopy.projects,
  items = defaultProjects,
  children,
}) {
  return (
    /* Projects showcase section with intro and ten-card grid fallback. */
    <section
      id="projects"
      className="bg-page py-[84px] max-[560px]:py-[56px]"
    >
      <div className="w-full max-w-[1200px] mx-auto px-6 max-[560px]:px-4">
        <div className="mb-9">
          <h2 className="font-display font-semibold text-ink leading-[1.15] text-[clamp(1.625rem,2.6vw,2.125rem)] max-w-[28ch] mb-3">
            {copy.h2}
          </h2>
          <p className="text-muted max-w-[64ch]">{copy.intro}</p>
        </div>

        {children ?? (
          <div className="grid grid-cols-3 max-[960px]:grid-cols-2 max-[560px]:grid-cols-1 gap-6">
            {items.map((project) => (
              <ProjectCard key={project.slug} {...project} copy={copy} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
