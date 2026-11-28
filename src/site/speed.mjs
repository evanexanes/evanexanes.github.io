/*
Program name : speed.mjs
Description  : Pre-launch live speed placeholders and check for unfilled tokens.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-28

History
Date          Description                       Programmer name
2026-11-28    Initial Implementation            EPPE
2026-11-28    Fill live measured speed values   EPPE
*/

// Live 3-run median mobile Lighthouse values measured on 2026-11-28 (Task 11 Step 2).
export const LIVE_SPEED = {
  perf: '100/100',
  lcp: '1.2 s',
  measuredOn: '28 November 2026',
};

/* Returns true if built HTML still contains any unfilled speed placeholder token. */
export function hasUnfilledSpeed(html) {
  return /\{\{(?:perf|lcp|measured_on)\}\}/.test(String(html));
}
