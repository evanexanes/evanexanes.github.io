/*
Program name : robots.txt.js
Description  : Astro endpoint generating robots.txt at build time.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-22

History
Date          Description                       Programmer name
2026-11-22    Initial Implementation            EPPE
*/

import { buildRobots } from '../site/sitemap.mjs';

/* Handles GET request and returns robots.txt response. */
export function GET(context) {
  // Generate robots.txt content using the configured site address.
  const text = buildRobots(context.site);

  // Return plain text response with utf-8 character set.
  return new Response(text, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
