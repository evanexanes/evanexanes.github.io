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
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { SITEMAP_PAGES, PORTED_PAGES } from '../../src/site/pages.mjs';
import { SITE, OLD_ORIGIN } from '../../src/site/address.mjs';
import { HINT_BUILT, BOOKING_LABEL_BUILT, META_CORRECTIONS } from '../../src/site/agreed.mjs';
import { parse, textOf, gitShow } from '../../scripts/gates/lib.mjs';

/* Reads a built file from dist. */
const read = (f) => readFileSync(`dist/${f}`, 'utf8');
// Every built HTML file, at any depth.
const pages = readdirSync('dist', { recursive: true }).filter((f) => f.endsWith('.html'));

test('every one of the 14 sitemap pages is built, and no others', () => {
  for (const s of SITEMAP_PAGES) assert.ok(existsSync(`dist/${s}.html`), s);
  assert.equal(pages.length, 14);
});

test('every page uses en-GB, preserves ported meta tags, and includes OG/Twitter social preview', () => {
  const social = `${SITE}/assets/social-preview.png`;
  /* Head meta tags sorted by key, stripping OG/Twitter image tags added by Plan 2. */
  const portedMetas = (html, { dropSocialImage = false } = {}) => [...parse(html).querySelectorAll('head meta')]
    .map((m) => `${m.getAttribute('name') ?? m.getAttribute('property') ?? 'charset'}=${(m.getAttribute('content') ?? m.getAttribute('charset')).replaceAll(OLD_ORIGIN, SITE)}`)
    .filter((entry) => !dropSocialImage || !/^(?:og:image|og:locale|twitter:image|twitter:card)=/.test(entry))
    .sort();

  for (const s of SITEMAP_PAGES) {
    const doc = parse(read(`${s}.html`));
    assert.equal(doc.documentElement.getAttribute('lang'), 'en-GB', s);
    assert.equal(doc.querySelector('meta[property="og:locale"]').getAttribute('content'), 'en_GB', s);
    assert.equal(doc.querySelector('meta[property="og:image"]').getAttribute('content'), social, s);
    assert.equal(doc.querySelector('meta[name="twitter:image"]').getAttribute('content'), social, s);
    assert.equal(doc.querySelector('meta[name="twitter:card"]').getAttribute('content'), 'summary_large_image', s);
  }

  for (const s of PORTED_PAGES) {
    assert.deepEqual(
      portedMetas(read(`${s}.html`), { dropSocialImage: true }),
      portedMetas(gitShow('main', `${s}.html`), { dropSocialImage: true })
        .map((entry) => (META_CORRECTIONS[s] ?? []).reduce((e, [before, after]) => e.replace(before, after), entry))
        .sort(),
      s,
    );
  }
});

test('canonical uses the site address across old and new pages', () => {
  /* The canonical link of one built page. */
  const canon = (f) => parse(read(f)).querySelector('link[rel="canonical"]').getAttribute('href');
  assert.equal(canon('index.html'), `${SITE}/`);
  assert.equal(canon('services.html'), `${SITE}/services.html`);
  assert.equal(canon('work.html'), `${SITE}/work.html`);
  assert.equal(canon('privacy.html'), `${SITE}/privacy.html`);
  assert.equal(canon('06-about.html'), `${SITE}/06-about.html`);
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

test('header and drawer expose the 4-item menu and mark active pages cleanly', () => {
  /* The links that carry aria-current inside nav or drawer navigation. */
  const cur = (f, part) => [...parse(read(f)).querySelectorAll(`${part} nav a[aria-current], ${part} .drawer-nav a[aria-current]`)].map((a) => `${a.getAttribute('href')}=${a.getAttribute('aria-current')}`);
  /* Nav item hrefs inside one chrome region. */
  const navHrefs = (f, part) => [...parse(read(f)).querySelectorAll(`${part} nav a, ${part} .drawer-nav a`)].map((a) => a.getAttribute('href'));

  // Home's 3-item header is tested in home.test.mjs.
  for (const part of ['header', '#site-drawer']) {
    for (const s of SITEMAP_PAGES.filter((p) => p !== 'index')) {
      assert.deepEqual(navHrefs(`${s}.html`, part), ['services.html', 'work.html', '06-about.html', '07-contact.html'], `${s} ${part}`);
    }
    assert.deepEqual(cur('services.html', part), ['services.html=page'], part);
    assert.deepEqual(cur('work.html', part), ['work.html=page'], part);
    assert.deepEqual(cur('06-about.html', part), ['06-about.html=page'], part);
    assert.deepEqual(cur('07-contact.html', part), ['07-contact.html=page'], part);
    assert.deepEqual(cur('02-case-study-corporate.html', part), ['work.html=page'], part);
  }
});

// Home structure, copy parity and schema are tested in tests/dist/home.test.mjs.

test('Services builds approved variant a with Service/Offer USD 600 and visible FAQPage', () => {
  const html = read('services.html');
  const doc = parse(html);
  assert.equal(textOf(doc.querySelector('h1')), 'Fix your current website in 14 days for USD 600, with results you can check.');
  const svcCta = doc.querySelector('[data-key="services.hero.a.cta"]');
  assert.equal(textOf(svcCta), 'Book a 30-minute site call');
  assert.equal(svcCta.getAttribute('aria-label'), `Book a 30-minute site call ${HINT_BUILT}`);
  assert.equal(doc.querySelector('.pre-footer'), null, 'Services uses Closer instead of PreFooter');
  const blocks = [...doc.querySelectorAll('script[type="application/ld+json"]')].map((s) => JSON.parse(s.textContent));
  assert.ok(blocks.some((b) => b['@type'] === 'Service' && b.offers?.price === '600' && b.offers?.priceCurrency === 'USD'));
  assert.equal(blocks.find((b) => b['@type'] === 'FAQPage')?.mainEntity?.length, 6);
});

test('Work groups Client work (08), This site (11), and Practice project builds (02-05) with PreFooter outside main', () => {
  const html = read('work.html');
  const doc = parse(html);
  assert.equal(textOf(doc.querySelector('h1')), 'Work and case studies');
  assert.match(textOf(doc.querySelector('main')), /Measured on the previous version of this site, 5 October 2026\./);
  assert.equal([...doc.querySelectorAll('.work-tag')].filter((el) => textOf(el) === 'Practice project').length, 4);
  for (const slug of ['02-case-study-corporate.html', '03-case-study-blog.html', '04-case-study-ecommerce.html', '05-case-study-personal.html', '08-case-study-tecadvance-blog.html', '11-case-study-seo.html']) {
    assert.ok(doc.querySelector(`main a[href="${slug}"]`), slug);
  }
  const preFooter = doc.querySelector('.pre-footer');
  assert.ok(preFooter, 'Work renders PreFooter');
  assert.equal(preFooter.closest('main'), null, 'PreFooter sits outside <main>');
});

test('Privacy renders the full 8-paragraph notice and PreFooter outside main', () => {
  const html = read('privacy.html');
  const doc = parse(html);
  const txt = textOf(doc.querySelector('main'));
  for (const phrase of ['GitHub Pages', 'Web3Forms', 'Cal.com', 'stays switched off until you click to load it', 'never sent anywhere', 'no analytics, no advertising trackers and no tracking cookies', 'delete a message you sent']) {
    assert.ok(txt.includes(phrase), phrase);
  }
  assert.ok(doc.querySelector(`a[href="https://cal.com/evan-exanes/30min"]`), 'PreFooter Cal link');
  assert.match(textOf(doc.querySelector('.pre-footer')), new RegExp(BOOKING_LABEL_BUILT));
  assert.equal(doc.querySelector('.pre-footer').closest('main'), null, 'PreFooter sits outside <main>');
});

test('Ported case studies and About include PreFooter outside main while Contact omits it', () => {
  for (const slug of ['02-case-study-corporate', '06-about', '08-case-study-tecadvance-blog', '11-case-study-seo']) {
    const doc = parse(read(`${slug}.html`));
    const preFooter = doc.querySelector('.pre-footer');
    assert.ok(preFooter, `${slug} renders PreFooter`);
    assert.equal(preFooter.closest('main'), null, `${slug} PreFooter sits outside <main>`);
  }
  const contactDoc = parse(read('07-contact.html'));
  assert.equal(contactDoc.querySelector('.pre-footer'), null, 'Contact omits duplicate PreFooter');
});

test("the theme is set before paint, with today's script word for word", () => {
  /* The text of the first head script that has no type: the theme-start script. */
  const theme = (html) => parse(html).querySelector('head script:not([type])').textContent.trim();
  assert.match(theme(read('02-case-study-corporate.html')), /localStorage\.getItem\('theme'\)/);
  assert.equal(theme(read('02-case-study-corporate.html')), theme(gitShow('main', '06-about.html')));
});

test('robots.txt allows everything and points at the sitemap at the site address', () => {
  assert.match(read('robots.txt'), /^User-agent: \*\nAllow: \/\n/m);
  assert.match(read('robots.txt'), new RegExp(`^Sitemap: ${SITE.replaceAll('.', '\\.')}/sitemap\\.xml$`, 'm'));
});

test('the built sitemap lists the fourteen pages at the site address, Home first', () => {
  /* Every <loc> in the built sitemap, in order. */
  const locs = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.equal(locs.length, 14);
  assert.equal(locs[0], `${SITE}/`);
  assert.ok(locs.every((l) => l.startsWith(`${SITE}/`)));
  assert.deepEqual(locs, SITEMAP_PAGES.map((s) => (s === 'index' ? `${SITE}/` : `${SITE}/${s}.html`)));
});

// Pages with no interactive component must not pay for React in the browser.
test('privacy and work ship no React island or React script', () => {
  for (const f of ['privacy.html', 'work.html']) {
    const doc = parse(read(f));
    assert.equal(doc.querySelectorAll('astro-island').length, 0, f);
    const sources = [...doc.querySelectorAll('script[src]')].map((el) => el.getAttribute('src'));
    assert.deepEqual(sources.filter((src) => /react|client/i.test(src)), [], f);
  }
});

// Only Home takes the new look; every other page keeps its fonts and has no page marker.
test('the other thirteen pages keep the old font preloads and carry no data-page', () => {
  for (const f of pages.filter((name) => name !== 'index.html')) {
    const doc = parse(read(f));
    const preloads = [...doc.querySelectorAll('link[rel="preload"][as="font"]')].map((el) => el.getAttribute('href'));
    assert.deepEqual(preloads, ['assets/fonts/newsreader-latin.woff2', 'assets/fonts/dm-sans-latin.woff2'], f);
    assert.equal(doc.documentElement.getAttribute('data-page'), null, f);
  }
});
