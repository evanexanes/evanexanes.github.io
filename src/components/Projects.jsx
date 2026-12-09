/*
Program name : Projects.jsx
Description  : Selected recent work section with visual cards, pill tags, dates and top-right Work link.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-05

History
Date          Description                       Programmer name
2026-12-05    Initial Implementation            EPPE
2026-12-10    Redesign 2: one token block       EPPE
2026-12-10    Show three case-study cards only  EPPE
2026-12-10    Add card visuals, pills, top link EPPE
2026-12-10    Render recent intro, SVG arrow  EPPE
*/

import { homeCopy } from '../data/homeCopy.js';
import { projects as defaultProjects } from '../data/projects.js';

/* Visual metadata matching each featured slug to a crisp capture or schematic workflow block. */
const CARD_VISUALS = {
  '11-seo-this-site': {
    src: '/assets/shots/portfolio-pagespeed-mobile.webp',
    alt: 'Portfolio site Lighthouse mobile result showing 100 across categories',
    width: 1280,
    height: 800,
  },
  '02-corporate-website': {
    src: '/assets/shots/corporate-home-desktop.webp',
    alt: 'Corporate practice website built in Elementor rendered cleanly on desktop',
    width: 1280,
    height: 800,
  },
};

/* Renders the 16:10 visual slot at the top of each recent work card. */
function CardVisual({ slug }) {
  const img = CARD_VISUALS[slug];
  if (img) {
    return (
      <img
        src={img.src}
        alt={img.alt}
        width={img.width}
        height={img.height}
        loading="lazy"
        decoding="async"
        className="w-full aspect-[16/10] object-cover object-top block border-b border-line"
      />
    );
  }
  return (
    <div className="w-full aspect-[16/10] bg-page border-b border-line p-5 flex flex-col justify-between">
      <div className="flex items-center justify-between gap-2 text-[12px] text-muted">
        <span>Bilingual B2B workflow</span>
        <span className="font-semibold text-denim">EN + DE</span>
      </div>
      <div className="grid grid-cols-2 gap-3 text-center">
        <div className="bg-surface border border-line rounded-control p-3">
          <span className="block font-display text-[1.75rem] font-medium text-ink leading-none tabular-nums">28</span>
          <span className="block text-[12px] text-muted mt-1">Topics</span>
        </div>
        <div className="bg-surface border border-line rounded-control p-3">
          <span className="block font-display text-[1.75rem] font-medium text-ink leading-none tabular-nums">56</span>
          <span className="block text-[12px] text-muted mt-1">Paired pages</span>
        </div>
      </div>
    </div>
  );
}

/* Renders three selected case-study cards with top-right link to the full Work page. */
export default function Projects({
  copy = homeCopy.recent,
  items = defaultProjects,
}) {
  const featured = copy.slugs
    .map((slug) => items.find((project) => project.slug === slug))
    .filter(Boolean);
  const linkCls =
    'inline-flex items-center min-h-[44px] font-semibold text-denim hover:text-denim-hover underline underline-offset-[4px] decoration-1 transition-colors duration-150 focus-visible:outline-[3px] focus-visible:outline-denim focus-visible:outline-offset-2 focus-visible:rounded-control';

  return (
    <section
      id="recent-work"
      className="bg-page border-t border-line py-16 lg:py-24"
    >
      <div className="w-full max-w-[1200px] mx-auto px-6 max-[560px]:px-4">
        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-9">
          <div className="min-w-0">
            <p className="text-[0.9375rem] font-medium text-muted mb-2">{copy.eyebrow}</p>
            <h2 className="font-display font-medium text-ink leading-[1.15] text-[clamp(1.75rem,2.8vw,2.35rem)] max-w-[26ch] m-0">
              {copy.h2}
            </h2>
            <p className="mt-2 text-muted text-[15px] leading-[1.55] max-w-[58ch] m-0">
              {copy.intro}
            </p>
          </div>
          <a href={copy.allHref} className={linkCls}>
            <span>{copy.all}</span>
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-1 shrink-0">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map((project) => (
            <article
              key={project.slug}
              className="flex flex-col min-w-0 bg-surface border border-line rounded-card overflow-hidden"
            >
              <CardVisual slug={project.slug} />
              <div className="p-6 flex flex-col flex-1 gap-3">
                <p className="text-muted text-[13px] font-semibold leading-[1.3] m-0">
                  {project.tag} · Case study
                </p>
                <h3 className="font-display font-medium text-ink text-[1.28rem] leading-[1.2] break-words m-0">
                  {project.title}
                </h3>
                <p className="text-muted text-[15px] leading-[1.58] m-0">
                  {project.summary}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-line bg-page px-2.5 py-0.5 text-[12px] font-medium text-ink"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-auto pt-2 flex items-center justify-between gap-2 text-[14px]">
                  <span className="text-muted">2026</span>
                  <a href={`/${project.href}`} className={linkCls}>
                    <span>{copy.linkCase}</span>
                    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-1 shrink-0">
                      <path d="M5 12h14m-6-6 6 6-6 6" />
                    </svg>
                    <span className="sr-only">: {project.title}</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
