/*
Program name : Problems.jsx
Description  : Asymmetric tinted narrative panel paired with full-bleed fault evidence cards.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-05

History
Date          Description                       Programmer name
2026-12-05    Initial Implementation            EPPE
2026-12-10    Redesign 2: one token block       EPPE
2026-12-10    Use problem id and 3-state grid   EPPE
2026-12-10    Ian-style narrative + card split  EPPE
*/

import { homeCopy } from '../data/homeCopy.js';

/* Renders full-bleed edge-to-edge fault evidence media for each problem card. */
function renderCardMedia({ slug, preview }) {
  if (slug === 'slow-phone') {
    return (
      <div className="w-full aspect-[16/10] border-b border-line overflow-hidden bg-page">
        <img
          src="/assets/shots/samplefix-before-pagespeed-mobile.webp"
          width={1280}
          height={1000}
          loading="lazy"
          decoding="async"
          alt="Google PageSpeed Insights mobile result before the fix, showing Performance 78 and Largest Contentful Paint 5.3 s"
          className="w-full h-full object-cover object-top block"
        />
      </div>
    );
  }
  if (slug === 'no-enquiry') {
    return (
      <div className="w-full aspect-[16/10] sm:aspect-auto sm:h-full border-b sm:border-b-0 sm:border-r border-line overflow-hidden bg-page">
        <img
          src="/assets/shots/samplefix-before-phone.webp"
          width={780}
          height={1688}
          loading="lazy"
          decoding="async"
          alt="Top of the practice site on a phone before the fix, showing no enquiry button on the first screen"
          className="w-full h-full object-cover object-top block"
        />
      </div>
    );
  }
  return (
    <div className="w-full aspect-[16/10] border-b border-line bg-page p-4 flex flex-col justify-center gap-3">
      {preview.map((result) => (
        <div key={result.slug} className="bg-surface border border-line rounded-control px-3.5 py-2.5">
          <p className="text-[11px] text-muted m-0">example-practice-site.github.io</p>
          <p className="font-display font-medium text-denim text-[16px] leading-[1.25] mt-0.5 mb-0.5">{result.title}</p>
          <p className="text-muted text-[13px] leading-[1.35] m-0">{result.description}</p>
        </div>
      ))}
    </div>
  );
}

/* Renders the left warm-paper diagnosis panel beside crisp white evidence cards. */
export default function Problems({ copy = homeCopy.problem }) {
  const topCards = copy.cards.slice(0, 2);
  const wideCard = copy.cards[2];

  return (
    <section
      id="problem"
      className="bg-surface border-t border-line py-16 lg:py-24"
    >
      <div className="w-full max-w-[1200px] mx-auto px-6 max-[560px]:px-4 grid grid-cols-1 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.62fr)] gap-8 items-stretch">
        <div className="min-w-0 bg-page rounded-card p-7 lg:p-8 flex flex-col justify-between gap-6">
          <div>
            <p className="text-[0.9375rem] font-medium text-muted mb-2">{copy.eyebrow}</p>
            <h2 className="font-display font-medium text-ink leading-[1.12] text-[clamp(1.75rem,2.8vw,2.35rem)] mb-4">
              {copy.h2}
            </h2>
            <p className="text-muted text-[16px] leading-[1.6] max-w-[44ch] m-0">{copy.body}</p>
          </div>

          <p className="pt-5 border-t border-line font-display italic text-ink text-[1.125rem] leading-[1.45] m-0">
            {copy.takeaway}
          </p>
        </div>

        <div className="min-w-0 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {topCards.map((card) => (
            <article
              key={card.slug}
              className="min-w-0 bg-surface border border-line rounded-card overflow-hidden flex flex-col"
            >
              {renderCardMedia(card)}
              <div className="p-5 flex-1">
                <h3 className="font-display font-medium text-ink text-[1.25rem] leading-[1.2] mb-2">
                  {card.title}
                </h3>
                <p className="text-muted text-[15px] leading-[1.55] m-0">{card.body}</p>
              </div>
            </article>
          ))}

          {wideCard && (
            <article className="sm:col-span-2 min-w-0 bg-surface border border-line rounded-card overflow-hidden grid grid-cols-1 sm:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] items-stretch">
              {renderCardMedia(wideCard)}
              <div className="p-6 flex flex-col justify-center">
                <h3 className="font-display font-medium text-ink text-[1.3rem] leading-[1.2] mb-2">
                  {wideCard.title}
                </h3>
                <p className="text-muted text-[15px] leading-[1.6] m-0">{wideCard.body}</p>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
