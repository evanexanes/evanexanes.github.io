/*
Program name : SampleFixLink.jsx
Description  : Band linking to the GitHub README with Lighthouse before/now readings.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-05

History
Date          Description                       Programmer name
2026-12-05    Initial Implementation            EPPE
2026-12-05    Allow horizontal table scroll     EPPE
2026-12-10    Redesign 2: one token block       EPPE
*/

import { homeCopy } from '../data/homeCopy.js';

/* Renders the Sample Fix GitHub link alongside the Lighthouse readings table. */
export default function SampleFixLink({ copy = homeCopy.sampleFix }) {
  const { readings } = copy;

  return (
    /* Sample Fix value band linking to GitHub README and displaying Lighthouse readings. */
    <section
      id="sample-fix"
      className="bg-surface border-y border-line py-[56px]"
    >
      <div className="w-full max-w-[1200px] mx-auto px-6 max-[560px]:px-4 grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] max-[960px]:grid-cols-1 gap-10 max-[960px]:gap-8 items-center">
        <div>
          <h2 className="font-display font-semibold text-ink leading-[1.15] text-[clamp(1.625rem,2.6vw,2.125rem)] max-w-[28ch] mb-[14px]">
            {copy.h2}
          </h2>
          <p className="text-ink mb-5 max-w-[64ch]">{copy.body}</p>
          <div className="flex flex-wrap items-baseline gap-[14px]">
            <a
              href={copy.href}
              className="inline-flex items-center min-h-[44px] font-semibold text-denim hover:text-denim-hover underline underline-offset-[3px] decoration-1 transition-colors duration-150 focus-visible:outline-[3px] focus-visible:outline-denim focus-visible:outline-offset-2 focus-visible:rounded-control"
            >
              {copy.link}
            </a>
          </div>
        </div>

        <div className="w-full bg-page border border-line rounded-card p-2 overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <caption className="px-4 py-3 max-[560px]:px-2 max-[560px]:py-[10px] border-b border-line text-muted text-[14px] max-[560px]:text-[14px] font-semibold text-left [caption-side:top]">
              {readings.caption}
            </caption>
            <thead>
              <tr className="bg-surface text-muted font-sans text-[14px] font-semibold">
                <td className="px-4 py-[14px] max-[560px]:px-2 max-[560px]:py-[10px] border-b border-line align-middle" />
                {readings.columns.map((col) => (
                  <th
                    key={col}
                    scope="col"
                    className="px-4 py-[14px] max-[560px]:px-2 max-[560px]:py-[10px] border-b border-line align-middle"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {readings.rows.map((row) => {
                const isNow = row.slug === 'now';
                const metricCls = isNow
                  ? 'px-4 py-[14px] max-[560px]:px-2 max-[560px]:py-[10px] border-b border-line align-middle tabular-nums whitespace-nowrap font-display text-[1.5rem] max-[560px]:text-[1.25rem] font-semibold text-ink leading-[1.1]'
                  : 'px-4 py-[14px] max-[560px]:px-2 max-[560px]:py-[10px] border-b border-line align-middle tabular-nums whitespace-nowrap text-muted text-[16px] max-[560px]:text-[14px]';

                return (
                  <tr
                    key={row.slug}
                    className="[&:last-child>th]:border-b-0 [&:last-child>td]:border-b-0"
                  >
                    <th
                      scope="row"
                      className="px-4 py-[14px] max-[560px]:px-2 max-[560px]:py-[10px] border-b border-line align-middle font-sans text-[15px] max-[560px]:text-[14px] font-medium text-ink"
                    >
                      {row.label}
                      {row.note && (
                        <>
                          {' '}
                          <span className="max-[560px]:block max-[560px]:text-muted max-[560px]:text-[13px]">
                            {row.note}
                          </span>
                        </>
                      )}
                    </th>
                    <td className={metricCls}>{row.performance}</td>
                    <td className={metricCls}>{row.paint}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
