/*
Program name : address.mjs
Description  : The site's own address, kept in one place.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-22

History
Date          Description                       Programmer name
2026-11-22    Initial Implementation            EPPE
2026-12-06    Drop port script comments         EPPE
2026-12-07    Squash for launch                 EPPE
*/

/* The address the site is built for. It stays on GitHub Pages' own address until a
   custom domain is bought. A domain then changes only this line: rebuild, and every
   canonical URL, Open Graph tag, schema url and absolute link follows. */
export const SITE = 'https://evanexanes.github.io';

/* The address the earlier live pages on main were written for; the structured-data gate treats it as this site. */
export const OLD_ORIGIN = 'https://evanexanes.github.io';
