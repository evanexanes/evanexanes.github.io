/*
Program name : agreed.mjs
Description  : The agreed differences between today's pages and the port.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-22

History
Date          Description                       Programmer name
2026-11-22    Initial Implementation            EPPE
*/

/* The screen-reader hint carried by booking links on today's live pages. */
export const HINT_LIVE = '(opens a booking calendar in a pop-up or a new tab)';

/* The shortened screen-reader hint used on ported pages. */
export const HINT_BUILT = '(opens a booking calendar in a new tab)';

/* The note that must open page 11. */
export const DATED_LINE = 'Measured on the previous version of this site, 5 October 2026.';

/* Maps each agreed block id to the single page slug permitted to carry it. */
export const AGREED_BLOCKS = {
  'where-i-started': '06-about',
  'page-11-dated-line': '11-case-study-seo',
};
