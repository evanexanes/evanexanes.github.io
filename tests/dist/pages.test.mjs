/*
Program name : pages.test.mjs
Description  : Checks the built pages in dist against today's pages on main.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-22

History
Date          Description                       Programmer name
2026-11-22    Initial Implementation            EPPE
2026-11-22    Add robots and sitemap tests      EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { SITEMAP_PAGES } from '../../src/site/pages.mjs';
import { SITE, OLD_ORIGIN } from '../../src/site/address.mjs';
import { HINT_LIVE, HINT_BUILT } from '../../src/site/agreed.mjs';
import { parse, textOf, gitShow } from '../../scripts/gates/lib.mjs';

/* Reads a built file from dist. */
const read = (f) => readFileSync(`dist/${f}`, 'utf8');
// Every built HTML file, at any depth.
const pages = readdirSync('dist', { recursive: true }).filter((f) => f.endsWith('.html'));
/* Text of a page outside <main>: skip link, header, drawer, footer. */
const chrome = (html) => { const d = parse(html); d.querySelector('main').remove(); return textOf(d.body); };

test('every page is built at its old file name, and no others', () => {
  for (const s of SITEMAP_PAGES) assert.ok(existsSync(`dist/${s}.html`), s);
  assert.equal(pages.length, 11);
});
test("every page keeps today's lang and head meta tags, at the site address", () => {
  /* Head meta tags as sorted key=value lines, today's address moved to SITE. */
  const metas = (html) => [...parse(html).querySelectorAll('head meta')]
    .map((m) => `${m.getAttribute('name') ?? m.getAttribute('property') ?? 'charset'}=${(m.getAttribute('content') ?? m.getAttribute('charset')).replaceAll(OLD_ORIGIN, SITE)}`)
    .sort();
  for (const s of SITEMAP_PAGES) {
    assert.deepEqual(metas(read(`${s}.html`)), metas(gitShow('main', `${s}.html`)), s);
    assert.equal(parse(read(`${s}.html`)).documentElement.getAttribute('lang'), 'en', s);
  }
});
test('canonical uses the site address', () => {
  /* The canonical link of one built page. */
  const canon = (f) => parse(read(f)).querySelector('link[rel="canonical"]').getAttribute('href');
  assert.equal(canon('06-about.html'), `${SITE}/06-about.html`);
  assert.equal(canon('index.html'), `${SITE}/`);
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
test('both menus mark the current page as today', () => {
  /* The links that carry aria-current inside one part of the page. */
  const cur = (f, part) => [...parse(read(f)).querySelectorAll(`${part} a[aria-current]`)].map((a) => `${a.getAttribute('href')}=${a.getAttribute('aria-current')}`);
  for (const part of ['header', '#site-drawer']) {
    assert.deepEqual(cur('06-about.html', part), ['06-about.html=page'], part);
    assert.deepEqual(cur('07-contact.html', part), ['07-contact.html=page'], part);
    assert.deepEqual(cur('index.html', part), ['index.html#work=page'], part);
    assert.deepEqual(cur('02-case-study-corporate.html', part), ['index.html#work=true'], part);
  }
});
test('header, drawer and footer read as today, minus the pop-up hint and Cookie settings', () => {
  const live = chrome(gitShow('main', '02-case-study-corporate.html')).replaceAll(HINT_LIVE, HINT_BUILT).replace(/ ?Cookie settings/, '');
  assert.equal(chrome(read('02-case-study-corporate.html')), live);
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
test('the built sitemap lists the eleven pages at the site address, Home first', () => {
  /* Every <loc> in the built sitemap, in order. */
  const locs = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.equal(locs.length, 11);
  assert.equal(locs[0], `${SITE}/`);
  assert.ok(locs.every((l) => l.startsWith(`${SITE}/`)));
  assert.deepEqual(locs, SITEMAP_PAGES.map((s) => (s === 'index' ? `${SITE}/` : `${SITE}/${s}.html`)));
});
