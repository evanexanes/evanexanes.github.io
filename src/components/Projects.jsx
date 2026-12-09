/*
Program name : Projects.jsx
Description  : Recent work section showing three selected case-study cards and Work link.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-05

History
Date          Description                       Programmer name
2026-12-05    Initial Implementation            EPPE
2026-12-10    Redesign 2: one token block       EPPE
2026-12-10    Show three case-study cards only  EPPE
*/

import { homeCopy } from '../data/homeCopy.js';
import { projects as defaultProjects } from '../data/projects.js';

/* Renders the three selected case-study cards and the link to the full Work page. */
export default function Projects({
  copy = homeCopy.recent,
  items = defaultProjects,
}) {
  const featured = copy.slugs
    .map((slug) => items.find((project) => project.slug === slug))
    .filter(Boolean);
  const linkCls =
    'inline-flex items-center min-h-[44px] font-semibold text-denim hover:text-denim-hover underline underline-offset-[3px] decoration-1 transition-colors duration-150 focus-visible:outline-[3px] focus-visible:outline-denim focus-visible:outline-offset-2 focus-visible:rounded-control';

  return (
    /* Recent work section with three case studies and See all projects link. */
    <section
      id="recent-work"
      className="bg-surface py-16 lg:py-24"
    >
      <div className="w-full max-w-[1200px] mx-auto px-6 max-[560px]:px-4">
        <div className="mb-9">
          <h2 className="font-display font-semibold text-ink leading-[1.15] text-[clamp(1.625rem,2.6vw,2.125rem)] max-w-[28ch] mb-3">
            {copy.h2}
          </h2>
          <p className="text-muted max-w-[64ch]">{copy.intro}</p>
        </div>

        <div className="grid grid-cols-3 max-[860px]:grid-cols-1 gap-6">
          {featured.map((project) => (
            <article
              key={project.slug}
              className="flex flex-col gap-3 min-w-0 p-6 bg-page border border-line rounded-card"
            >
              <p className="text-muted text-[14px] font-semibold leading-[1.3] max-w-[64ch]">
                {project.tag}
              </p>
              <h3 className="font-display font-semibold text-ink text-[1.25rem] leading-[1.15] break-words">
                {project.title}
              </h3>
              <p className="text-ink text-[16px] leading-[1.5] max-w-[64ch]">
                {project.summary}
              </p>
              <p className="mt-auto pt-2 text-muted text-[14px] leading-[1.45]">
                {project.tags.join(', ')}
              </p>
              <div className="pt-3 border-t border-line">
                <a href={`/${project.href}`} className={linkCls}>
                  {copy.linkCase}
                  <span className="sr-only">: {project.title}</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8">
          <a href={copy.allHref} className={linkCls}>
            {copy.all}
          </a>
        </div>
      </div>
    </section>
  );
}
