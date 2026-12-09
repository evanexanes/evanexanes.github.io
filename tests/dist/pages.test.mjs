/*
Program name : pages.test.mjs
Description  : Checks the built 14-page Ledger site in dist against spec and copy rules.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-22

History
Date          Description                       Programmer name
2026-11-22    Initial Implementation            EPPE
2026-11-22    Add robots and sitemap tests      EPPE
2026-11-28    Verify 14-page Ledger dist build  EPPE
2026-11-28    Assert zero speed placeholders    EPPE
2026-12-04    Apply agreed meta corrections     EPPE
2026-12-04    Guard: no React on plain pages    EPPE
2026-12-05    Guard: old fonts off Home only    EPPE
2026-12-05    Move Home checks to home.test     EPPE
2026-12-06    Move Services checks to test    EPPE
2026-12-06    Move Work checks to work.test   EPPE
2026-12-06    Move case studies to test       EPPE
2026-12-06    Move remaining pages to tests   EPPE
2026-12-06    Drop ported meta comparison       EPPE
2026-12-07    Squash for launch                 EPPE
2026-12-10    Preload only the heading font     EPPE
2026-12-10    Header marks page; no em dash     EPPE
2026-12-10    Final CTA is short, one button    EPPE
2026-12-10    Check em dash on all 15 pages   EPPE
2026-12-10    Every page but Privacy has FAQ  EPPE
2026-12-10    Update to 19 pages & Newsreader EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { SITEMAP_PAGES } from '../../src/site/pages.mjs';
import { SITE } from '../../src/site/address.mjs';
import { CTA_LABEL, CTA_HREF } from '../../src/site/agreed.mjs';
import { parse, textOf } from '../../scripts/gates/lib.mjs';

/* Reads a built file from dist. */
const read = (f) => readFileSync(`dist/${f}`, 'utf8');
// Every built HTML file, at any depth.
const pages = readdirSync('dist', { recursive: true }).filter((f) => f.endsWith('.html'));

test('every one of the 19 sitemap pages is built, and no others', () => {
  for (const s of SITEMAP_PAGES) assert.ok(existsSync(`dist/${s}.html`), s);
  assert.equal(pages.length, 19);
});

test('every page uses en-GB, and includes OG/Twitter social preview', () => {
  const social = `${SITE}/assets/social-preview.png`;
  for (const s of SITEMAP_PAGES) {
    const doc = parse(read(`${s}.html`));
    assert.equal(doc.documentElement.getAttribute('lang'), 'en-GB', s);
    assert.equal(doc.querySelector('meta[property="og:locale"]').getAttribute('content'), 'en_GB', s);
    assert.equal(doc.querySelector('meta[property="og:image"]').getAttribute('content'), social, s);
    assert.equal(doc.querySelector('meta[name="twitter:image"]').getAttribute('content'), social, s);
    assert.equal(doc.querySelector('meta[name="twitter:card"]').getAttribute('content'), 'summary_large_image', s);
  }
});

test('canonical uses the site address across old and new pages', () => {
  /* The canonical link of one built page. */
  const canon = (f) => parse(read(f)).querySelector('link[rel="canonical"]').getAttribute('href');
  assert.equal(canon('index.html'), `${SITE}/`);
  assert.equal(canon('services.html'), `${SITE}/services.html`);
  assert.equal(canon('sample-fix.html'), `${SITE}/sample-fix.html`);
  assert.equal(canon('work.html'), `${SITE}/work.html`);
  assert.equal(canon('blog.html'), `${SITE}/blog.html`);
  assert.equal(canon('privacy.html'), `${SITE}/privacy.html`);
  assert.equal(canon('06-about.html'), `${SITE}/06-about.html`);
  assert.equal(canon('07-contact.html'), `${SITE}/07-contact.html`);
});

test('every address of this site uses SITE; no Cal.com embed, no consent button on any page', () => {
  for (const f of pages) {
    const h = read(f);
    // Each absolute address on either of the site's hosts, old or new, must start with SITE.
    for (const [url] of h.matchAll(/https?:\/\/evanexanes\.(?:github\.io|com)\b[^"'\s<>)]*/g)) {
      assert.ok(url === SITE || url.startsWith(`${SITE}/`), `${f}: ${url}`);
    }
    assert.doesNotMatch(h, /data-cal-|cal\.com\/embed/, f);
    assert.doesNotMatch(h, /footer-consent|Cookie settings/, f);
  }
});

// Home, Services, Sample Fix, Work, Case Studies, About, Contact and Privacy are tested in their own dist suites.

test('robots.txt allows everything and points at the sitemap at the site address', () => {
  assert.match(read('robots.txt'), /^User-agent: \*\nAllow: \/\n/m);
  assert.match(read('robots.txt'), new RegExp(`^Sitemap: ${SITE.replaceAll('.', '\\.')}/sitemap\\.xml$`, 'm'));
});

test('the built sitemap lists the nineteen pages at the site address, Home first', () => {
  /* Every <loc> in the built sitemap, in order. */
  const locs = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.equal(locs.length, 19);
  assert.equal(locs[0], `${SITE}/`);
  assert.ok(locs.every((l) => l.startsWith(`${SITE}/`)));
  assert.deepEqual(locs, SITEMAP_PAGES.map((s) => (s === 'index' ? `${SITE}/` : `${SITE}/${s}.html`)));
});

// Every page preloads only the redesign-2 heading font, root-absolute, with no page-scoped token layer.
test('every page preloads only the heading font', () => {
  for (const f of pages) {
    const doc = parse(read(f));
    const preloads = [...doc.querySelectorAll('link[rel="preload"][as="font"]')].map((el) => el.getAttribute('href'));
    assert.deepEqual(preloads, ['/assets/fonts/newsreader-latin.woff2'], f);
    assert.equal(doc.documentElement.hasAttribute('data-page'), false, f);
    assert.equal(doc.querySelector('.pre-footer'), null, f);
  }
});

// The header marks where you are: Home on the Home page, the CTA on the Contact page.
test('the header marks where you are', () => {
  const home = parse(read('index.html'));
  assert.equal(home.querySelector('header nav ul a[href="/"]')?.getAttribute('aria-current'), 'page', 'Home link');
  const blog = parse(read('blog.html'));
  assert.equal(blog.querySelector('header nav ul a[href="/blog.html"]')?.getAttribute('aria-current'), 'page', 'Blog index link');
  const post = parse(read('blog/why-slow-wordpress-pages-lose-mobile-enquiries.html'));
  assert.equal(post.querySelector('header nav ul a[href="/blog.html"]')?.getAttribute('aria-current'), 'page', 'Blog post link');
  const contact = parse(read('07-contact.html'));
  assert.equal(contact.querySelector('header a[data-cta="header"]')?.getAttribute('aria-current'), 'page', 'Contact CTA');
  for (const f of pages) {
    const cta = parse(read(f)).querySelector('header a[data-cta="header"]');
    if (!cta) continue;
    assert.equal(textOf(cta), CTA_LABEL, f);
    assert.equal(cta.getAttribute('href'), CTA_HREF, f);
  }
});

// No em or en dash is visible on any page.
test('no em dash in visible text on any page', () => {
  for (const f of pages) {
    assert.doesNotMatch(textOf(parse(read(f)).querySelector('body')), /[\u2013\u2014]/, f);
  }
});

test('every final CTA is short and has one button', () => {
  for (const f of pages) {
    const doc = parse(read(f));
    const cta = doc.querySelector('#final-cta');
    if (!cta) continue;
    assert.ok(textOf(cta).split(/\s+/).filter(Boolean).length <= 60, `${f}: over 60 words`);
    assert.equal(cta.querySelectorAll('ul').length, 0, `${f}: has a list`);
    const links = [...cta.querySelectorAll('a')];
    assert.equal(links.length, 1, `${f}: links`);
    assert.equal(links[0].getAttribute('href'), CTA_HREF, `${f}: href`);
  }
});

// Every built page except privacy.html has #faq with 3 to 5 details[name="faq"] items.
test('every page but Privacy has a FAQ', () => {
  for (const f of pages) {
    const doc = parse(read(f));
    if (f === 'privacy.html') {
      assert.equal(doc.querySelector('#faq'), null, 'privacy.html must have no #faq');
      continue;
    }
    const items = [...doc.querySelectorAll('#faq details[name="faq"]')];
    assert.ok(items.length >= 3 && items.length <= 5, `${f}: expected 3 to 5 FAQ items, got ${items.length}`);
  }
});
