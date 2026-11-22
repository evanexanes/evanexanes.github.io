/*
Program name : sitemap.xml.js
Description  : Astro endpoint generating sitemap.xml at build time.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-22

History
Date          Description                       Programmer name
2026-11-22    Initial Implementation            EPPE
*/

import { buildSitemap } from '../site/sitemap.mjs';
import { SITEMAP_PAGES } from '../site/pages.mjs';

/* Handles GET request and returns sitemap XML response. */
export function GET(context) {
  // Generate sitemap XML for all sitemap pages.
  const xml = buildSitemap(context.site, SITEMAP_PAGES);

  // Return XML response with application/xml content type.
  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
}
