/*
Program name : extract.test.mjs
Description  : Unit tests for the port script that lifts today's pages.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-22

History
Date          Description                       Programmer name
2026-11-22    Initial Implementation            EPPE
2026-11-22    Test rewrite to any address       EPPE
2026-11-28    Extend agreed port differences    EPPE
2026-11-28    Verify EXTRACT_SLUGS omits new  EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { EXTRACT_SLUGS, extractMain, extractMeta, rewriteOrigin, transformMain } from '../../scripts/port/extract.mjs';
import { SITE } from '../../src/site/address.mjs';
import { BOOKING_LABEL_BUILT, CONTACT_INTRO } from '../../src/site/agreed.mjs';
import { NEW_PAGES, PORTED_PAGES } from '../../src/site/pages.mjs';

// No Home main: for pages whose transform does not need it.
const none = { homeMain: '' };
// Today's booking link: Cal.com pop-up attributes and the old screen-reader hint.
const booking = '<a class="btn" href="https://cal.com/evan-exanes/30min" target="_blank" rel="noopener noreferrer" data-cal-link="evan-exanes/30min" data-cal-namespace="30min" data-cal-config=\'{"layout":"month_view"}\'>Schedule a call<span class="visually-hidden"> (opens a booking calendar in a pop-up or a new tab)</span></a>';
// Today's Home main, reduced to the work list, the first-year block and the testimonials.
const home = '<section id="work"><div class="work-list"><article>08</article></div><div class="section-head work-sub" id="first-year"><h3 class="section-title">Where I started: first-year code</h3></div><div class="work-list"><article><h4 class="work-title">MotoPulse</h4></article></div></section><section class="section" id="testimonials"><p>Quote</p></section>';

test('extractMain returns only the inside of main', () => {
  assert.equal(extractMain('<header>H</header><main id="main"><p>X</p></main>'), '<p>X</p>');
});

test('EXTRACT_SLUGS covers index plus PORTED_PAGES only, excluding new Astro pages', () => {
  assert.deepEqual(EXTRACT_SLUGS, ['index', ...PORTED_PAGES]);
  for (const slug of NEW_PAGES) {
    assert.ok(!EXTRACT_SLUGS.includes(slug), slug);
  }
});
test('booking links lose data-cal-*, switch to Book a 30-minute call and keep href, target and the new hint', () => {
  const out = transformMain(booking, '06-about', none);
  assert.doesNotMatch(out, /data-cal-/);
  assert.doesNotMatch(out, /Schedule a call/);
  assert.match(out, new RegExp(BOOKING_LABEL_BUILT));
  assert.match(out, /href="https:\/\/cal\.com\/evan-exanes\/30min"/);
  assert.match(out, /target="_blank"/);
  assert.match(out, /\(opens a booking calendar in a new tab\)/);
});
test('WordPress popup text is left alone', () => {
  const p = '<p>A Hire Me popup opens from any Hire Me button.</p>';
  assert.equal(transformMain(p, '05-case-study-personal', none), p);
});
test('the old address moves to the site address, the repo link stays', () => {
  // A target other than SITE proves the rewrite runs while SITE is still the old address.
  const to = 'https://example.test';
  assert.equal(rewriteOrigin('href="https://evanexanes.github.io/11-case-study-seo.html"', to), 'href="https://example.test/11-case-study-seo.html"');
  assert.equal(rewriteOrigin('href="https://github.com/evanexanes/evanexanes.github.io"', to), 'href="https://github.com/evanexanes/evanexanes.github.io"');
  assert.equal(rewriteOrigin('"http://evanexanes.github.io/corporate-website/"', to), '"https://example.test/corporate-website/"');
  assert.equal(rewriteOrigin('"https://evanexanes.github.io/corporate-website/"'), `"${SITE}/corporate-website/"`);
});
test('Home loses the testimonials and the first-year block, keeps #work', () => {
  const out = transformMain(home, 'index', { homeMain: home });
  assert.doesNotMatch(out, /testimonials|first-year|MotoPulse/);
  assert.match(out, /id="work"/);
  assert.match(out, /<article>08<\/article>/);
});
test('About gains the block at the end and strips closing-cta; Contact swaps intro', () => {
  const out = transformMain('<section id="certificates"></section><section class="closing-cta"><p>Old CTA</p></section>', '06-about', { homeMain: home });
  assert.match(out, /data-agreed="where-i-started"[\s\S]*<h2 class="section-title">Where I started: first-year code<\/h2>[\s\S]*<h3 class="work-title">MotoPulse<\/h3>/);
  assert.doesNotMatch(out, /closing-cta|Old CTA/);
  const contact = transformMain('<section class="hero"><p class="hero-support">Old contact intro</p></section>', '07-contact', none);
  assert.match(contact, /data-agreed="contact-intro"/);
  assert.ok(contact.includes(CONTACT_INTRO));
  assert.doesNotMatch(contact, /Old contact intro/);
});
test('page 11 opens with the dated line', () => {
  const out = transformMain('<section class="case-header"><div class="container"><h1>SEO</h1></div></section>', '11-case-study-seo', none);
  assert.match(out, /<div class="container"><p class="dated-note" data-agreed="page-11-dated-line">Measured on the previous version of this site, 5 October 2026\.<\/p><h1>/);
});
test('extractMeta reads the head, keeps extra meta tags, finds JSON-LD in head and body, rewrites addresses', () => {
  const head = '<head><title>About — Evan Exanes</title><meta name="description" content="D"><meta property="og:type" content="profile"><meta property="og:title" content="OT"><meta property="og:description" content="OD"><meta name="google-site-verification" content="V"><script type="application/ld+json">{"url":"https://evanexanes.github.io/06-about.html"}</script></head>';
  const m = extractMeta(`<html>${head}<body><main></main><footer></footer><script type="application/ld+json">{"@type":"Person"}</script></body></html>`);
  assert.deepEqual([m.title, m.description, m.ogTitle, m.ogDescription, m.ogType], ['About — Evan Exanes', 'D', 'OT', 'OD', 'profile']);
  assert.equal(m.extraMeta.length, 1);
  assert.match(m.extraMeta[0], /name="google-site-verification"/);
  assert.equal(m.jsonLd.length, 2);
  assert.equal(JSON.parse(m.jsonLd[0]).url, `${SITE}/06-about.html`);
  assert.equal(JSON.parse(m.jsonLd[1])['@type'], 'Person');
});
