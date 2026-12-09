/*
Program name : Problems.jsx
Description  : Three website faults section illustrated with practice site captures.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-05

History
Date          Description                       Programmer name
2026-12-05    Initial Implementation            EPPE
2026-12-10    Redesign 2: one token block       EPPE
2026-12-10    Use problem id and 3-state grid   EPPE
*/

import { homeCopy } from '../data/homeCopy.js';

/* Renders the visual slot for each problem card from screenshots or the drawn search preview. */
function renderCardMedia({ slug, preview }) {
  if (slug === 'slow-phone') {
    return (
      <div className="h-[320px] min-[640px]:max-[960px]:h-[220px] max-[639px]:h-[280px] w-full rounded-card border border-line overflow-hidden mb-5 min-[640px]:max-[960px]:mb-0 bg-page p-2 flex items-center">
        <img
          src="assets/shots/samplefix-before-speed-crop.webp"
          width={720}
          height={440}
          loading="lazy"
          alt="Google PageSpeed Insights mobile result before the fix, showing Performance 78 and Largest Contentful Paint 5.3 s"
          className="w-full h-auto max-h-full object-contain object-center block"
        />
      </div>
    );
  }
  if (slug === 'no-enquiry') {
    return (
      <div className="h-[320px] min-[640px]:max-[960px]:h-[220px] max-[639px]:h-[280px] w-full rounded-card overflow-hidden mb-5 min-[640px]:max-[960px]:mb-0 bg-page flex justify-center">
        <img
          src="assets/shots/samplefix-before-phone.webp"
          width={780}
          height={1688}
          loading="lazy"
          alt="Top of the practice site on a phone before the fix, showing no enquiry button on the first screen"
          className="w-auto h-full object-contain border border-line rounded-card block"
        />
      </div>
    );
  }
  return (
    <div className="h-[320px] min-[640px]:max-[960px]:h-[220px] max-[639px]:h-[280px] w-full rounded-card border border-line bg-page mb-5 min-[640px]:max-[960px]:mb-0 p-4 flex flex-col justify-center gap-3">
      {preview.map((result) => (
        <div key={result.slug} className="border-b border-line pb-[10px] last:border-b-0 last:pb-0">
          <p className="font-display font-semibold text-ink text-[16px] leading-[1.3] mb-[2px]">{result.title}</p>
          <p className="text-muted text-[15px] leading-[1.35]">{result.description}</p>
        </div>
      ))}
    </div>
  );
}

/* Renders the three common small-business website faults measured on the practice site. */
export default function Problems({ copy = homeCopy.problem }) {
  return (
    /* Problems section showing three measured faults that cost enquiries. */
    <section
      id="problem"
      className="bg-surface border-y border-line py-16 lg:py-24"
    >
      <div className="w-full max-w-[1200px] mx-auto px-6 max-[560px]:px-4">
        <div className="mb-9">
          <h2 className="font-display font-semibold text-ink leading-[1.15] text-[clamp(1.625rem,2.6vw,2.125rem)] max-w-[28ch] mb-3">
            {copy.h2}
          </h2>
          <p className="text-muted max-w-[64ch]">{copy.body}</p>
        </div>

        <div className="grid grid-cols-3 max-[960px]:grid-cols-1 gap-8 lg:gap-10">
          {copy.cards.map((card) => (
            <article
              key={card.slug}
              className="flex flex-col min-[640px]:max-[960px]:grid min-[640px]:max-[960px]:grid-cols-[minmax(0,260px)_minmax(0,1fr)] min-[640px]:max-[960px]:gap-6 min-[640px]:max-[960px]:items-center min-w-0"
            >
              {renderCardMedia(card)}
              <div className="min-w-0">
                <h3 className="font-display font-semibold text-ink text-[1.25rem] leading-[1.15] mb-2">
                  {card.title}
                </h3>
                <p className="text-ink text-[16px] max-w-[64ch]">{card.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
