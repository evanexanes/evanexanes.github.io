/*
Program name : sample-fix.test.mjs
Description  : Checks the built Sample Fix page in dist against the deck and styled spec.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-06

History
Date          Description                       Programmer name
2026-12-06    Initial Implementation            EPPE
2026-12-07    Squash for launch                 EPPE
2026-12-07    Assert hero and speed images    EPPE
2026-12-10    Redesign 2: one token block       EPPE
2026-12-10    Header, footer from siteCopy      EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { HINT_BUILT, BOOKING_LABEL_BUILT } from '../../src/site/agreed.mjs';
import { CAL_URL } from '../../src/data/booking.js';
import { navLinks } from '../../src/data/navLinks.js';
import { siteCopy } from '../../src/data/siteCopy.js';
import { parse, textOf } from '../../scripts/gates/lib.mjs';

/* Reads a built HTML file from dist. */
const read = (file) => readFileSync(`dist/${file}`, 'utf8');

/* Merges entity text nodes and normalizes punctuation spacing introduced when textOf joins inline nodes. */
const cleanText = (node) => {
  node.normalize();
  return textOf(node).replace(/\s+([,.;:!?)])/g, '$1');
};

/* Parses src/site/sample-fix-deck.txt into ordered [key, value] entries. */
const loadDeck = () =>
  readFileSync('src/site/sample-fix-deck.txt', 'utf8')
    .split(/\r?\n/)
    .filter(Boolean)
    .map((line) => {
      const idx = line.indexOf(': ');
      assert.ok(idx > 0, `invalid deck line: ${line}`);
      return [line.slice(0, idx), line.slice(idx + 2)];
    });

// Keys from sample-fix-deck.txt that are not static visible body text in dist/sample-fix.html.
const EXCLUDED_DECK_KEYS = [
  ['samplefix.page.mode', 'page configuration metadata, not body text'],
  ['samplefix.page.role', 'page configuration metadata, not body text'],
  ['samplefix.page.traffic', 'page configuration metadata, not body text'],
  ['samplefix.page.awareness', 'page configuration metadata, not body text'],
  ['samplefix.page.register', 'page configuration metadata, not body text'],
  ['samplefix.page.language', 'HTML lang attribute on root element, not body text'],
  ['samplefix.meta.title', 'head title element, not body text'],
  ['samplefix.meta.description', 'head meta description attribute, not body text'],
  ['samplefix.cta.fud', 'hero-CTA FUD note omitted because Sample Fix caps booking links at header and closing'],
  ['samplefix.hero.visual', 'visual slot note, not rendered copy'],
  ['samplefix.proof.visual', 'visual slot note, not rendered copy'],
  ['samplefix.value.visual', 'visual slot note, not rendered copy'],
  ['samplefix.compare.visual', 'visual slot note, not rendered copy'],
  ['samplefix.how.visual', 'visual slot note, not rendered copy'],
  ['samplefix.guarantee.visual', 'visual slot note, not rendered copy'],
  ['samplefix.closer.visual', 'visual slot note, not rendered copy'],
];

const COLON_PAIR_KEYS = new Set([
  'samplefix.hero.benefit1',
  'samplefix.hero.benefit2',
  'samplefix.hero.benefit3',
  'samplefix.hero.benefit4',
  'samplefix.value.block1',
  'samplefix.value.block2',
  'samplefix.value.block3',
  'samplefix.value.block4',
  'samplefix.value.block5',
]);

const PIPE_ROW_KEYS = new Set([
  'samplefix.proof.stat1',
  'samplefix.proof.stat2',
  'samplefix.proof.stat3',
  'samplefix.value.phone1',
  'samplefix.value.phone2',
  'samplefix.value.phone3',
  'samplefix.value.phone4',
  'samplefix.value.phone5',
  'samplefix.value.phone6',
  'samplefix.value.phone7',
  'samplefix.value.phone8',
  'samplefix.value.desk1',
  'samplefix.value.desk2',
  'samplefix.value.desk3',
  'samplefix.value.desk4',
  'samplefix.value.desk5',
  'samplefix.compare.row1',
  'samplefix.compare.row2',
  'samplefix.compare.row3',
  'samplefix.compare.row4',
  'samplefix.compare.row5',
  'samplefix.compare.row6',
  'samplefix.how.fact1',
  'samplefix.how.fact2',
  'samplefix.how.fact3',
  'samplefix.how.fact4',
  'samplefix.how.fact5',
  'samplefix.how.title1',
  'samplefix.how.title2',
  'samplefix.how.title3',
  'samplefix.how.title4',
  'samplefix.how.title5',
  'samplefix.how.title6',
  'samplefix.how.title7',
  'samplefix.guarantee.next1',
  'samplefix.guarantee.next2',
  'samplefix.guarantee.next3',
  'samplefix.guarantee.next4',
  'samplefix.guarantee.next5',
]);

test('every visible value in sample-fix-deck.txt appears verbatim in dist/sample-fix.html', () => {
  const deck = loadDeck();
  const deckMap = new Map(deck);
  const excludedSet = new Set(EXCLUDED_DECK_KEYS.map(([key]) => key));

  for (const [key] of EXCLUDED_DECK_KEYS) {
    assert.ok(deckMap.has(key), `excluded key must exist in deck: ${key}`);
  }

  const doc = parse(read('sample-fix.html'));
  const bodyText = cleanText(doc.body);

  for (const [key, value] of deck) {
    if (excludedSet.has(key)) continue;

    if (key === 'samplefix.header.nav') {
      for (const item of value.split('; ').map((s) => s.trim())) {
        assert.ok(bodyText.includes(item), `missing nav item for ${key}: ${item}`);
      }
      continue;
    }

    if (COLON_PAIR_KEYS.has(key)) {
      const colonIdx = value.indexOf(': ');
      assert.ok(colonIdx > 0, `expected colon in ${key}`);
      const title = value.slice(0, colonIdx);
      const body = value.slice(colonIdx + 2);
      assert.ok(bodyText.includes(title), `missing title for ${key}: ${title}`);
      assert.ok(bodyText.includes(body), `missing body for ${key}: ${body}`);
      continue;
    }

    if (key === 'samplefix.guarantee.excluded') {
      const colonIdx = value.indexOf(': ');
      assert.ok(colonIdx > 0, `expected colon in ${key}`);
      const heading = value.slice(0, colonIdx);
      const items = value.slice(colonIdx + 2).split('; ').map((s) => s.trim());
      assert.ok(bodyText.includes(heading), `missing heading for ${key}: ${heading}`);
      for (const item of items) {
        assert.ok(bodyText.includes(item), `missing exclusion item for ${key}: ${item}`);
      }
      continue;
    }

    if (PIPE_ROW_KEYS.has(key)) {
      const parts = value.split(' | ').map((s) => s.trim());
      for (const part of parts) {
        assert.ok(bodyText.includes(part), `missing pipe segment for ${key}: ${part}`);
      }
      continue;
    }

    assert.ok(bodyText.includes(value), `missing deck text for ${key}: ${value}`);
  }
});

test('the Sample Fix sections appear in the approved order', () => {
  const doc = parse(read('sample-fix.html'));
  const sectionIds = [...doc.querySelectorAll('main section[id]')].map((el) => el.getAttribute('id'));
  assert.deepEqual(sectionIds, [
    'overview',
    'summary',
    'speed',
    'contact-path',
    'search-basics',
    'next',
    'closing',
  ]);
  assert.ok(doc.querySelector('main nav#contents'), 'contents bar missing');
});

test('exactly 1 booking link to cal.com, labelled Book a 30-minute call and opening safely', () => {
  const doc = parse(read('sample-fix.html'));
  const calLinks = [...doc.querySelectorAll('a[href*="cal.com"]')];
  assert.equal(calLinks.length, 1, `expected 1 cal.com links, got ${calLinks.length}`);
  assert.equal(doc.querySelectorAll('footer a[href*="cal.com"]').length, 0, 'footer must have no booking link');
  for (const link of calLinks) {
    assert.equal(link.getAttribute('href'), CAL_URL);
    assert.equal(link.getAttribute('target'), '_blank');
    const rel = (link.getAttribute('rel') || '').split(/\s+/);
    assert.ok(rel.includes('noopener') && rel.includes('noreferrer'), 'booking link must use rel noopener noreferrer');
    const label = textOf(link);
    assert.ok(
      label === BOOKING_LABEL_BUILT || label === `${BOOKING_LABEL_BUILT} ${HINT_BUILT}`,
      `unexpected cal.com link label: ${label}`,
    );
  }
});

test('header nav matches navLinks with Sample Fix active and no Contact link; footer matches agreed order', () => {
  const doc = parse(read('sample-fix.html'));
  const headerLinks = [...doc.querySelectorAll('header nav a')].map((a) => ({
    label: textOf(a),
    href: a.getAttribute('href'),
    current: a.getAttribute('aria-current'),
  }));
  assert.deepEqual(
    headerLinks,
    navLinks.map(({ slug, label, href }) => ({
      label,
      href,
      current: slug === 'sample-fix' ? 'page' : null,
    })),
  );
  assert.equal(doc.querySelector('header nav a[href*="07-contact"]'), null, 'header nav must exclude Contact');

  const footerLabels = [...doc.querySelectorAll('footer a')].map((a) => textOf(a));
  assert.deepEqual(
    footerLabels,
    siteCopy.footer.links.map((l) => l.label),
  );
});

test('Sample Fix meta, fonts, CreativeWork JSON-LD and zero PreFooter match spec', () => {
  const deckMap = new Map(loadDeck());
  const doc = parse(read('sample-fix.html'));
  assert.equal(cleanText(doc.querySelector('head title')), deckMap.get('samplefix.meta.title'));
  assert.equal(
    doc.querySelector('head meta[name="description"]')?.getAttribute('content'),
    deckMap.get('samplefix.meta.description'),
  );
  assert.equal(doc.documentElement.hasAttribute('data-page'), false);
  assert.equal(doc.querySelector('.pre-footer'), null, 'Sample Fix uses closing band instead of PreFooter');

  const preloads = [...doc.querySelectorAll('head link[rel="preload"][as="font"]')].map((el) => el.getAttribute('href'));
  assert.deepEqual(preloads, ['/assets/fonts/schibsted-grotesk-latin.woff2']);

  const blocks = [...doc.querySelectorAll('script[type="application/ld+json"]')].map((s) => JSON.parse(s.textContent));
  assert.ok(blocks.some((b) => b['@type'] === 'CreativeWork'));
  assert.equal(blocks.some((b) => /Review|AggregateRating/i.test(JSON.stringify(b))), false);
});

test('Sample Fix has no em/en dashes, ships one Navbar island, scrollable tables and real images', () => {
  const doc = parse(read('sample-fix.html'));
  assert.doesNotMatch(cleanText(doc.body), /[–—]/, 'body text must not contain em or en dashes');
  assert.equal(doc.querySelectorAll('astro-island').length, 1, 'only Navbar should ship as an interactive island');

  for (const table of doc.querySelectorAll('main table')) {
    const cls = (table.parentElement?.getAttribute('class') || '').split(/\s+/);
    assert.ok(cls.includes('overflow-x-auto'), 'every table wrapper must use overflow-x-auto');
  }

  const heroImg = doc.querySelector('#overview img');
  assert.ok(heroImg, 'expected hero evidence image in #overview');
  assert.equal(heroImg.getAttribute('src'), 'assets/shots/samplefix-before-desktop.webp');
  assert.equal(Number(heroImg.getAttribute('width')), 1440);
  assert.equal(Number(heroImg.getAttribute('height')), 900);
  assert.notEqual(heroImg.getAttribute('loading'), 'lazy');
  assert.equal(
    heroImg.getAttribute('fetchpriority') ?? heroImg.getAttribute('fetchPriority'),
    'high',
  );
  assert.ok((heroImg.getAttribute('alt') || '').trim().length > 5);

  const speedImgs = [...doc.querySelectorAll('#speed img')];
  assert.deepEqual(
    speedImgs.map((img) => img.getAttribute('src')),
    [
      'assets/shots/samplefix-before-pagespeed-mobile.webp',
      'assets/shots/samplefix-after-pagespeed-mobile.webp',
    ],
  );
  for (const img of speedImgs) {
    assert.equal(Number(img.getAttribute('width')), 1280);
    assert.equal(Number(img.getAttribute('height')), 1000);
    assert.ok((img.getAttribute('alt') || '').trim().length > 5);
  }

  const imgs = [...doc.querySelectorAll('#contact-path img')];
  assert.equal(imgs.length, 2, 'expected 2 real phone WebP images in #contact-path');
  for (const img of imgs) {
    assert.ok(Number(img.getAttribute('width')) > 0);
    assert.ok(Number(img.getAttribute('height')) > 0);
    assert.ok((img.getAttribute('alt') || '').trim().length > 5);
  }

  assert.equal(doc.querySelectorAll('main [role="img"]').length, 0, 'expected 0 NEEDED placeholders on Sample Fix');
});
