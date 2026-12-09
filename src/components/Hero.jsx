/*
Program name : Hero.jsx
Description  : Home hero section with headline, site check link and Sample Fix shot beside readings.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-05

History
Date          Description                       Programmer name
2026-12-05    Initial Implementation            EPPE
2026-12-05    Wire hero image and priority      EPPE
2026-12-09    Phone card above photo            EPPE
2026-12-10    Redesign 2: one token block       EPPE
2026-12-10    Use site check CTA and Sample Fix EPPE
*/

import { homeCopy } from '../data/homeCopy.js';
import { heroShot } from '../data/homeMedia.js';
import { siteCopy } from '../data/siteCopy.js';

/* Splits a "Label: Value" reading line into definition term and value parts. */
function splitReading(line) {
  const idx = line.indexOf(': ');
  if (idx === -1) return { label: line, value: '' };
  return { label: line.slice(0, idx + 1), value: line.slice(idx + 2) };
}

/* Renders the Home hero section with value proposition, CTA, Sample Fix link and readings. */
export default function Hero({ copy = homeCopy.hero, image = heroShot }) {
  const [cardLabel, ...readingLines] = copy.benefits;

  return (
    /* Hero value proposition, byline, primary site check link, Sample Fix link and readings. */
    <section
      id="hero"
      className="bg-page pt-12 pb-16 max-[560px]:pt-6 max-[560px]:pb-12"
    >
      <div className="w-full max-w-[1200px] mx-auto px-6 max-[560px]:px-4 grid grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] max-[960px]:grid-cols-1 gap-12 max-[960px]:gap-8 items-start">
        <div className="min-w-0">
          <p className="text-muted text-[15px] max-[560px]:text-[14px] mb-3 max-w-[60ch]">
            {copy.audience}
          </p>
          <h1 className="font-display font-bold text-ink leading-[1.12] tracking-[-0.015em] text-[clamp(2.125rem,3.6vw,3.125rem)] max-w-[18ch] [text-wrap:balance] break-words mb-3">
            {copy.h1}
          </h1>
          <p className="text-muted text-[15px] font-medium mb-4 max-w-[60ch]">
            {copy.byline}
          </p>
          <p className="text-ink text-[17px] leading-[1.6] max-w-[52ch] mb-6">
            {copy.sub}
          </p>
          <div className="flex flex-wrap items-center gap-4 mb-4">
            <a
              href={siteCopy.cta.href}
              data-cta="hero"
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-[11px] rounded-control bg-denim hover:bg-denim-hover text-on-denim hover:text-on-denim font-sans text-[16px] font-semibold leading-[1.35] no-underline hover:no-underline border border-transparent transition-colors duration-150 focus-visible:outline-[3px] focus-visible:outline-denim focus-visible:outline-offset-2"
            >
              {siteCopy.cta.label}
            </a>
            <a
              href={copy.secondaryHref}
              className="inline-flex items-center min-h-[44px] px-2 font-semibold text-denim hover:text-denim-hover underline underline-offset-[3px] decoration-1 transition-colors duration-150 focus-visible:outline-[3px] focus-visible:outline-denim focus-visible:outline-offset-2 focus-visible:rounded-control"
            >
              {copy.secondary}
            </a>
          </div>
          <p className="text-muted text-[15px] leading-[1.55] max-w-[54ch]">
            {siteCopy.cta.promise}
          </p>
        </div>

        <div className="min-w-0 flex flex-col gap-4 max-[560px]:flex-col-reverse max-[560px]:gap-3 max-w-[520px] w-full justify-self-end max-[960px]:justify-self-stretch max-[960px]:max-w-none">
          <img
            src={image.src}
            width={image.width}
            height={image.height}
            alt={image.alt}
            loading="eager"
            fetchPriority="high"
            className="aspect-[16/10] w-full object-cover object-top rounded-card border border-line block"
          />

          <div className="bg-surface border border-line rounded-card p-5">
            <p className="text-muted text-[14px] leading-[1.45] mb-3 max-w-[64ch]">
              {cardLabel}
            </p>
            <dl className="grid grid-cols-2 max-[359px]:grid-cols-1 gap-4 m-0">
              {readingLines.map((line) => {
                const { label, value } = splitReading(line);
                return (
                  <div key={line} className="min-w-0">
                    <dt className="text-muted text-[14px] leading-[1.35]">{label}</dt>
                    <dd className="mt-1 mb-0 text-ink font-display font-semibold text-[1.375rem] tabular-nums max-w-[64ch]">
                      {value}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
