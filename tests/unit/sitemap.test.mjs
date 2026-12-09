/*
Program name : sitemap.test.mjs
Description  : Unit tests for the sitemap and robots.txt builders.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-22

History
Date          Description                       Programmer name
2026-11-22    Initial Implementation            EPPE
2026-11-28    14-page sitemap                 EPPE
2026-12-06    15-page sitemap with sample-fix  EPPE
2026-12-07    Squash for launch                 EPPE
2026-12-10    Update sitemap count to 19      EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildSitemap, buildRobots } from '../../src/site/sitemap.mjs';
import { SITEMAP_PAGES } from '../../src/site/pages.mjs';

// A site address that is not today's, so a builder that ignores its argument fails.
const SITE_X = 'https://example.test';
/* The <loc> values of a sitemap, in order. */
const locsOf = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

test('the sitemap lists the nineteen pages at the given address, Home first, in order', () => {
  const locs = locsOf(buildSitemap(SITE_X, SITEMAP_PAGES));
  assert.equal(locs.length, 19);
  assert.equal(locs[0], 'https://example.test/');
  assert.equal(locs[1], 'https://example.test/services.html');
  assert.ok(locs.includes('https://example.test/blog.html'));
  assert.ok(locs.includes('https://example.test/blog/why-slow-wordpress-pages-lose-mobile-enquiries.html'));
  assert.ok(locs.includes('https://example.test/02-case-study-corporate.html'));
  assert.ok(locs.includes('https://example.test/07-contact.html'));
  assert.ok(locs.includes('https://example.test/services.html'));
  assert.ok(locs.includes('https://example.test/sample-fix.html'));
  assert.ok(locs.includes('https://example.test/work.html'));
  assert.ok(locs.includes('https://example.test/privacy.html'));
});
test('the sitemap has no lastmod and no other address', () => {
  const xml = buildSitemap(SITE_X, SITEMAP_PAGES);
  assert.doesNotMatch(xml, /lastmod|github\.io|evanexanes/);
  assert.match(xml, /^<\?xml version="1\.0" encoding="UTF-8"\?>\n<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/);
  assert.match(xml, /<\/urlset>\n$/);
});
test('a trailing slash on the address does not double up', () => {
  assert.deepEqual(locsOf(buildSitemap('https://example.test/', ['index', '06-about'])), ['https://example.test/', 'https://example.test/06-about.html']);
});
test('robots.txt allows everything, keeps the demo-site note, and names the sitemap at the given address', () => {
  const txt = buildRobots(SITE_X);
  assert.match(txt, /^User-agent: \*\nAllow: \/\n/m);
  assert.match(txt, /^Sitemap: https:\/\/example\.test\/sitemap\.xml$/m);
  assert.match(txt, /^# example\.test: /);
  assert.match(txt, /noindex tag on every page instead of a Disallow/);
  assert.doesNotMatch(txt, /github\.io|Disallow: /);
  assert.ok(txt.endsWith('\n') && !txt.endsWith('\n\n'));
});
