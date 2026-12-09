/*
Program name : Hero.jsx
Description  : Home hero section with headline, booking action and first practice readings.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-05

History
Date          Description                       Programmer name
2026-12-05    Initial Implementation            EPPE
2026-12-05    Wire hero image and priority      EPPE
2026-12-09    Phone card above photo            EPPE
2026-12-10    Redesign 2: one token block       EPPE
*/

import { homeCopy } from '../data/homeCopy.js';
import { heroImage } from '../data/homeMedia.js';
import BookButton from './BookButton.jsx';

/* Parses the strip sentence into its two link phrases without duplicating copy. */
function renderStrip(strip) {
  const colonIdx = strip.indexOf(': ');
  const joinIdx = strip.indexOf(', and ');
  if (colonIdx === -1 || joinIdx === -1 || !strip.endsWith('.')) {
    return strip;
  }
  const prefix = strip.slice(0, colonIdx);
  const certsText = strip.slice(colonIdx + 2, joinIdx);
  const repoText = strip.slice(joinIdx + 6, -1);
  const linkCls =
    'text-denim hover:text-denim-hover underline underline-offset-[3px] decoration-1 transition-colors duration-150 focus-visible:outline-[3px] focus-visible:outline-denim focus-visible:outline-offset-2 focus-visible:rounded-control';

  return (
    <>
      {prefix}:{' '}
      <a href="06-about.html" className={linkCls}>
        {certsText}
      </a>
      , and{' '}
      <a
        href="https://github.com/evanexanes/evanexanes.github.io"
        target="_blank"
        rel="noopener noreferrer"
        className={linkCls}
      >
        {repoText}
      </a>
      .
    </>
  );
}

/* Splits a "Label: Value" reading line into definition term and value parts. */
function splitReading(line) {
  const idx = line.indexOf(': ');
  if (idx === -1) return { label: line, value: '' };
  return { label: line.slice(0, idx + 1), value: line.slice(idx + 2) };
}

/* Renders the Home hero section with value proposition, CTA and practice readings card. */
export default function Hero({ copy = homeCopy.hero, image = heroImage }) {
  const [cardLabel, ...readingLines] = copy.benefits;

  return (
    /* Hero value proposition, byline, primary booking link and practice readings card. */
    <section
      id="hero"
      className="bg-page pt-[52px] pb-[80px] max-[560px]:pt-6 max-[560px]:pb-[56px]"
    >
      <div className="w-full max-w-[1200px] mx-auto px-6 max-[560px]:px-4 grid grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] max-[900px]:grid-cols-1 gap-[56px] max-[960px]:gap-8 items-start">
        <div className="min-w-0">
          <p className="text-muted text-[15px] max-[560px]:text-[14px] mb-[14px] max-[560px]:mb-[10px] max-w-[64ch]">
            {copy.proofTop}
          </p>
          <h1 className="font-display font-semibold text-ink leading-[1.15] text-[clamp(2.125rem,3.8vw,3rem)] max-[560px]:text-[2.125rem] max-w-[19ch] [text-wrap:balance] mb-3 max-[560px]:mb-[14px]">
            {copy.h1}
          </h1>
          <p className="text-muted text-[15px] font-medium mb-[14px] max-w-[64ch]">
            {copy.byline}
          </p>
          <p className="text-ink text-[17px] max-w-[52ch] mb-6 max-[560px]:mb-[18px]">
            {copy.sub}
          </p>
          <div className="flex flex-col items-start gap-[10px] mb-6">
            <BookButton placement="hero" />
            <p className="text-muted text-[15px] max-w-[54ch]">{copy.fud}</p>
          </div>
          <p className="pt-4 border-t border-line text-muted text-[15px] max-w-[58ch]">
            {renderStrip(copy.strip)}
          </p>
        </div>

        <div className="relative pb-9 max-[560px]:pb-0 max-w-[420px] w-full justify-self-end max-[900px]:justify-self-stretch max-[900px]:max-w-none max-[560px]:flex max-[560px]:flex-col-reverse max-[560px]:gap-3">
          {image?.src ? (
            <img
              src={image.src}
              srcSet={image.srcSet}
              sizes={image.sizes}
              width={image.width}
              height={image.height}
              alt={image.alt}
              loading="eager"
              fetchPriority="high"
              className="aspect-[4/5] max-[560px]:aspect-[4/3] w-full object-cover rounded-card border border-line block"
            />
          ) : (
            <div
              aria-hidden="true"
              className="aspect-[4/5] max-[560px]:aspect-[4/3] w-full border-[1.5px] border-dashed border-line rounded-card bg-surface"
            />
          )}

          <div className="relative z-[2] mt-[-88px] mx-4 max-[560px]:mt-0 max-[560px]:mx-0 px-5 py-[18px] bg-surface border border-line rounded-card">
            <p className="text-muted text-[14px] leading-[1.45] mb-[10px] max-w-[64ch]">
              {cardLabel}
            </p>
            <dl className="grid grid-cols-2 gap-4 m-0">
              {readingLines.map((line) => {
                const { label, value } = splitReading(line);
                return (
                  <div key={line}>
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
