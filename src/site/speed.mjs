/*
Program name : speed.mjs
Description  : Pre-launch live speed placeholders and check for unfilled tokens.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-28

History
Date          Description                       Programmer name
2026-11-28    Initial Implementation            EPPE
*/

// Pre-launch placeholders filled after the first live Pages deploy (Task 11 Step 2).
export const LIVE_SPEED = {
  perf: '{{perf}}',
  lcp: '{{lcp}}',
  measuredOn: '{{measured_on}}',
};

/* Returns true if built HTML still contains any unfilled speed placeholder token. */
export function hasUnfilledSpeed(html) {
  return /\{\{(?:perf|lcp|measured_on)\}\}/.test(String(html));
}
