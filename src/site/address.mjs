/*
Program name : address.mjs
Description  : The site's own address, kept in one place.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-22

History
Date          Description                       Programmer name
2026-11-22    Initial Implementation            EPPE
*/

/* The address the site is built for. It stays on GitHub Pages' own address until a
   custom domain is bought. A domain then changes only this line: re-run the port
   (node scripts/port/extract.mjs) and rebuild, and every canonical URL, Open Graph
   tag, schema url and absolute link follows. */
export const SITE = 'https://evanexanes.github.io';

/* The address today's live pages on main are written for. The port rewrites it,
   and its http:// form, to SITE. */
export const OLD_ORIGIN = 'https://evanexanes.github.io';
