/*
Program name : ProjectCard.jsx
Description  : Single portfolio project card showing category tag, summary, tech and links.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-05

History
Date          Description                       Programmer name
2026-12-05    Initial Implementation            EPPE
2026-12-10    Redesign 2: one token block       EPPE
*/

import { homeCopy } from '../data/homeCopy.js';

/* Renders a single project card with tech chips and case study or repository links. */
export default function ProjectCard({
  tag,
  title,
  summary,
  category,
  tags = [],
  href,
  hrefType = 'case',
  repo,
  copy = homeCopy.projects,
}) {
  const linkLabel = hrefType === 'live' ? copy.linkLive : copy.linkCase;
  const linkCls =
    'inline-flex items-center min-h-[44px] text-[15px] font-semibold text-denim hover:text-denim-hover underline underline-offset-[3px] decoration-1 transition-colors duration-150 focus-visible:outline-[3px] focus-visible:outline-denim focus-visible:outline-offset-2 focus-visible:rounded-control';

  return (
    /* Project summary card with stack chips and verification links. */
    <article
      data-category={category}
      className="flex flex-col gap-3 min-w-0 p-5 bg-surface border border-line rounded-card"
    >
      <p className="text-muted text-[14px] font-semibold leading-[1.3] max-w-[64ch]">
        {tag}
      </p>
      <h3 className="font-display font-semibold text-ink text-[1.25rem] leading-[1.15] break-words">
        {title}
      </h3>
      <p className="text-ink text-[16px] leading-[1.5] max-w-[64ch]">{summary}</p>

      <ul className="flex flex-wrap gap-[6px] list-none mt-auto pt-1">
        {tags.map((item) => (
          <li
            key={item}
            className="inline-flex items-center px-[11px] py-[5px] rounded-full bg-page border border-line text-ink text-[14px] leading-[1.35] max-w-[64ch]"
          >
            {item}
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-x-4 gap-y-[6px] pt-[10px] border-t border-line">
        {href && (
          <a href={href} className={linkCls}>
            {linkLabel}
            <span className="sr-only">: {title}</span>
          </a>
        )}
        {repo && (
          <a href={repo} className={linkCls}>
            {copy.linkCode}
            <span className="sr-only">: {title}</span>
          </a>
        )}
      </div>
    </article>
  );
}
