/*
Program name : sitemap.mjs
Description  : Builds sitemap.xml and robots.txt for the site.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-22

History
Date          Description                       Programmer name
2026-11-22    Initial Implementation            EPPE
*/

import { pathFor } from './pages.mjs';

/* Escapes XML special characters in a URL string. */
function escapeXml(str) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

/* Builds the sitemap XML string from site address and page slugs. */
export function buildSitemap(site, slugs) {
  // Generate url entries for each slug.
  const urls = slugs.map((slug) => {
    const loc = escapeXml(new URL(pathFor(slug), site).href);
    return `  <url>\n    <loc>${loc}</loc>\n  </url>`;
  });

  // Construct complete sitemap XML with declaration and urlset element.
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

/* Builds the robots.txt content allowing all crawling and linking sitemap. */
export function buildRobots(site) {
  // Extract host and origin from the site address.
  const url = site instanceof URL ? site : new URL(site);

  // Return the complete robots.txt string.
  return `# ${url.host}: Evan Exanes's portfolio.
# This file covers the whole host, including the demo sites under /<repo>/. Those carry a
# noindex tag on every page instead of a Disallow here: a blocked page's noindex is never read.
User-agent: *
Allow: /

Sitemap: ${url.origin}/sitemap.xml
`;
}
