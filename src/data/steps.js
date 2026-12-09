/*
Program name : steps.js
Description  : Six timeline steps for the 14-day Website Fix process.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-05

History
Date          Description                       Programmer name
2026-12-05    Initial Implementation            EPPE
2026-12-10    Switch wording to site check      EPPE
*/

/* Ordered six steps explaining how the 14-day Website Fix and payments run. */
export const steps = [
  {
    slug: 'before-you-pay',
    when: 'Before you pay',
    what: 'The free site check. Within 2 working days I email your readings and tell you whether the Fix fits.',
  },
  {
    slug: 'sign-off',
    when: 'Sign-off',
    what: 'We agree the scope in writing. You pay USD 300.',
  },
  {
    slug: 'day-1',
    when: 'Day 1',
    what: 'Full backup, working copy and first readings.',
  },
  {
    slug: 'day-7',
    when: 'Day 7',
    what: 'A written progress note with interim readings.',
  },
  {
    slug: 'by-day-14',
    when: 'By day 14',
    what: 'You check the copy and approve it. Then it goes live.',
  },
  {
    slug: 'handover',
    when: 'Handover',
    what: 'We go through the final readings and every change together. You pay the second USD 300.',
  },
];
