/*
Program name : Proof.jsx
Description  : Before-and-after phone screenshots, PageSpeed readings table and Sample Fix link.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-05

History
Date          Description                       Programmer name
2026-12-05    Initial Implementation            EPPE
2026-12-05    Allow horizontal table scroll     EPPE
2026-12-10    Redesign 2: one token block       EPPE
2026-12-10    Use proof id and fold Sample Fix  EPPE
*/

import { homeCopy } from '../data/homeCopy.js';

/* Renders the before-and-after proof screenshots, readings table, notes and Sample Fix link. */
export default function Proof({ copy = homeCopy.proof }) {
  const beforeLabel = copy.columns[1];
  const afterLabel = copy.columns[2];

  return (
    /* Proof section comparing before and after mobile screenshots and readings. */
    <section
      id="proof"
      className="bg-surface py-16 lg:py-24"
    >
      <div className="w-full max-w-[1200px] mx-auto px-6 max-[560px]:px-4">
        <div className="mb-9">
          <h2 className="font-display font-semibold text-ink leading-[1.15] text-[clamp(1.625rem,2.6vw,2.125rem)] max-w-[28ch] mb-3">
            {copy.h2}
          </h2>
          <p className="text-muted max-w-[64ch]">{copy.body}</p>
        </div>

        <div className="grid grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] max-[960px]:grid-cols-1 gap-12 max-[960px]:gap-8 items-center mb-7">
          <div className="flex items-start w-full gap-4 max-[560px]:gap-[10px]">
            <figure className="relative z-[1] w-[calc(50%-8px)] max-[560px]:w-[calc(50%-5px)] shrink bg-page border border-line rounded-card overflow-hidden">
              <figcaption className="px-[14px] py-[10px] border-b border-line bg-page">
                <span className="font-display text-[15px] font-semibold text-muted">
                  {beforeLabel}
                </span>
              </figcaption>
              <img
                src="assets/shots/samplefix-before-phone.webp"
                width={780}
                height={1688}
                loading="lazy"
                alt="Practice site on a phone before the fix, with no enquiry button in the hero"
                className="w-full h-auto block"
              />
            </figure>

            <figure className="relative z-[2] w-[calc(50%-8px)] max-[560px]:w-[calc(50%-5px)] shrink mt-8 bg-page border border-line rounded-card overflow-hidden">
              <figcaption className="px-[14px] py-[10px] border-b border-line bg-page">
                <span className="font-display text-[15px] font-semibold text-denim">
                  {afterLabel}
                </span>
              </figcaption>
              <img
                src="assets/shots/samplefix-after-phone.webp"
                width={780}
                height={1688}
                loading="lazy"
                alt="Practice site on a phone after the fix, with the Free Consultation button in the hero"
                className="w-full h-auto block"
              />
            </figure>
          </div>

          <div className="border border-line rounded-card bg-page overflow-x-auto p-2">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-surface text-muted font-sans text-[14px] font-semibold">
                  {copy.columns.map((col) => (
                    <th
                      key={col}
                      scope="col"
                      className="px-[18px] py-4 max-[560px]:px-[10px] max-[560px]:py-3 border-b border-line align-middle"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {copy.stats.map((stat) => (
                  <tr
                    key={stat.slug}
                    className="[&:last-child>th]:border-b-0 [&:last-child>td]:border-b-0"
                  >
                    <th
                      scope="row"
                      className="px-[18px] py-4 max-[560px]:px-[10px] max-[560px]:py-3 border-b border-line align-middle font-sans text-[16px] font-medium text-ink"
                    >
                      {stat.label}
                    </th>
                    <td className="px-[18px] py-4 max-[560px]:px-[10px] max-[560px]:py-3 border-b border-line align-middle text-muted text-[16px] whitespace-nowrap tabular-nums">
                      {stat.before}
                    </td>
                    <td className="px-[18px] py-4 max-[560px]:px-[10px] max-[560px]:py-3 border-b border-line align-middle font-display text-[1.75rem] max-[560px]:text-[1.375rem] font-semibold text-ink leading-[1.1] whitespace-nowrap tabular-nums">
                      {stat.after}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div id="sample-fix" className="flex flex-col items-start gap-2 pt-5 border-t border-line">
          <p className="text-muted text-[15px] max-w-[64ch]">{copy.note}</p>
          <p className="text-muted text-[15px] max-w-[64ch]">{copy.caption}</p>
          <a
            href={copy.href}
            className="inline-flex items-center min-h-[44px] mt-1 font-semibold text-denim hover:text-denim-hover underline underline-offset-[3px] decoration-1 transition-colors duration-150 focus-visible:outline-[3px] focus-visible:outline-denim focus-visible:outline-offset-2 focus-visible:rounded-control"
          >
            {copy.link}
          </a>
        </div>
      </div>
    </section>
  );
}
