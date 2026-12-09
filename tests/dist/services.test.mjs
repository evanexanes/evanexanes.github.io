/*
Program name : services.test.mjs
Description  : Checks the built Services page in dist against the deck and styled spec.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-06

History
Date          Description                       Programmer name
2026-12-06    Initial Implementation            EPPE
2026-12-07    Squash for launch                 EPPE
2026-12-10    Redesign 2: one token block       EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { HINT_BUILT, BOOKING_LABEL_BUILT } from '../../src/site/agreed.mjs';
import { CAL_URL } from '../../src/data/booking.js';
import { navLinks } from '../../src/data/navLinks.js';
import { homeCopy } from '../../src/data/homeCopy.js';
import { parse, textOf } from '../../scripts/gates/lib.mjs';

/* Reads a built HTML file from dist. */
const read = (file) => readFileSync(`dist/${file}`, 'utf8');

/* Merges entity text nodes and normalizes punctuation spacing introduced when textOf joins inline nodes. */
const cleanText = (node) => {
  node.normalize();
  return textOf(node).replace(/\s+([,.;:!?)])/g, '$1');
};

/* Parses src/site/services-deck.txt into ordered [key, value] entries. */
const loadDeck = () =>
  readFileSync('src/site/services-deck.txt', 'utf8')
    .split(/\r?\n/)
    .filter(Boolean)
    .map((line) => {
      const idx = line.indexOf(': ');
      assert.ok(idx > 0, `invalid deck line: ${line}`);
      return [line.slice(0, idx), line.slice(idx + 2)];
    });

// Keys from services-deck.txt that are not static visible body text in dist/services.html.
const EXCLUDED_DECK_KEYS = [
  ['services.page.mode', 'page configuration metadata, not body text'],
  ['services.page.role', 'page configuration metadata, not body text'],
  ['services.page.traffic', 'page configuration metadata, not body text'],
  ['services.page.awareness', 'page configuration metadata, not body text'],
  ['services.page.register', 'page configuration metadata, not body text'],
  ['services.page.language', 'HTML lang attribute on root element, not body text'],
  ['services.meta.title', 'head title element, not body text'],
  ['services.meta.description', 'head meta description attribute, not body text'],
  ['services.header.nav', 'midterm live header uses navLinks without Sample Fix until Sample Fix page ships'],
  ['services.hero.visual', 'visual slot note, not rendered copy'],
  ['services.value.visual', 'visual slot note, not rendered copy'],
  ['services.compare.visual', 'visual slot note, not rendered copy'],
  ['services.how.visual', 'visual slot note, not rendered copy'],
  ['services.proof.visual', 'visual slot note, not rendered copy'],
  ['services.guarantee.visual', 'visual slot note, not rendered copy'],
  ['services.faq.visual', 'visual slot note, not rendered copy'],
  ['services.closer.visual', 'visual slot note, not rendered copy'],
];

const BLOCK_KEYS = new Set([
  'services.value.block1',
  'services.value.block2',
  'services.value.block3',
  'services.value.block4',
  'services.value.block5',
]);
const EXCLUSION_LIST_KEY = 'services.value.block6';
const COMPARE_ROW_KEYS = new Set([
  'services.compare.row1',
  'services.compare.row2',
  'services.compare.row3',
  'services.compare.row4',
  'services.compare.row5',
]);
const TIMELINE_STEP_KEYS = new Set([
  'services.how.step1',
  'services.how.step2',
  'services.how.step3',
  'services.how.step4',
  'services.how.step5',
  'services.how.step6',
]);

test('every visible value in services-deck.txt appears in dist/services.html', () => {
  const deck = loadDeck();
  const deckMap = new Map(deck);
  const excludedSet = new Set(EXCLUDED_DECK_KEYS.map(([key]) => key));

  for (const [key] of EXCLUDED_DECK_KEYS) {
    assert.ok(deckMap.has(key), `excluded key must exist in deck: ${key}`);
  }

  const doc = parse(read('services.html'));
  const bodyText = cleanText(doc.body);

  for (const [key, value] of deck) {
    if (excludedSet.has(key)) continue;

    if (BLOCK_KEYS.has(key)) {
      const colonIdx = value.indexOf(': ');
      assert.ok(colonIdx > 0, `expected block colon in ${key}`);
      const title = value.slice(0, colonIdx);
      const body = value.slice(colonIdx + 2);
      assert.ok(bodyText.includes(title), `missing block title for ${key}: ${title}`);
      assert.ok(bodyText.includes(body), `missing block body for ${key}: ${body}`);
      continue;
    }

    if (key === EXCLUSION_LIST_KEY) {
      const colonIdx = value.indexOf(': ');
      assert.ok(colonIdx > 0, `expected exclusion colon in ${key}`);
      const heading = value.slice(0, colonIdx);
      const items = value
        .slice(colonIdx + 2)
        .split('; ')
        .map((s) => s.trim().replace(/\.$/, ''));
      assert.ok(bodyText.includes(heading), `missing heading for ${key}: ${heading}`);
      for (const item of items) {
        assert.ok(bodyText.includes(item), `missing exclusion item for ${key}: ${item}`);
      }
      continue;
    }

    if (COMPARE_ROW_KEYS.has(key)) {
      const parts = value.split(' | ').map((s) => s.trim());
      assert.equal(parts.length, 3, `expected 3 pipe parts in ${key}`);
      const criteria = parts[0];
      const fix = parts[1].replace(/^Website Fix:\s*/, '');
      const rebuild = parts[2].replace(/^Rebuild:\s*/, '');
      assert.ok(bodyText.includes(criteria), `missing compare criteria for ${key}: ${criteria}`);
      assert.ok(bodyText.includes(fix), `missing Website Fix cell for ${key}: ${fix}`);
      assert.ok(bodyText.includes(rebuild), `missing Rebuild cell for ${key}: ${rebuild}`);
      continue;
    }

    if (TIMELINE_STEP_KEYS.has(key)) {
      const parts = value.split(' | ').map((s) => s.trim());
      assert.equal(parts.length, 3, `expected 3 pipe parts in ${key}`);
      const stage = parts[0];
      const you = parts[1].replace(/^You:\s*/, '');
      const me = parts[2].replace(/^Me:\s*/, '');
      assert.ok(bodyText.includes(stage), `missing timeline stage for ${key}: ${stage}`);
      assert.ok(bodyText.includes(you), `missing owner step for ${key}: ${you}`);
      assert.ok(bodyText.includes(me), `missing developer step for ${key}: ${me}`);
      continue;
    }

    assert.ok(bodyText.includes(value), `missing deck text for ${key}: ${value}`);
  }
});

test('the eight Services section ids exist in the approved order', () => {
  const doc = parse(read('services.html'));
  const sectionIds = [...doc.querySelectorAll('main section[id]')].map((el) => el.getAttribute('id'));
  assert.deepEqual(sectionIds, [
    'hero',
    'scope',
    'compare',
    'timeline',
    'safety',
    'terms',
    'faq',
    'contact',
  ]);
});

test('at most 3 booking links to cal.com, all labelled Book a 30-minute call and opening safely', () => {
  const doc = parse(read('services.html'));
  const calLinks = [...doc.querySelectorAll('a[href*="cal.com"]')];
  assert.equal(calLinks.length, 3, `expected 3 cal.com links, got ${calLinks.length}`);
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

test('header nav matches navLinks with Services active and no Contact link; footer links unchanged', () => {
  const doc = parse(read('services.html'));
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
      current: slug === 'services' ? 'page' : null,
    })),
  );
  assert.equal(doc.querySelector('header nav a[href*="07-contact"]'), null, 'header nav must exclude Contact');

  const footerLabels = [...doc.querySelectorAll('footer a')].map((a) => textOf(a));
  assert.deepEqual(
    footerLabels,
    homeCopy.footer.links.map((l) => l.label),
  );
});

test('Services meta, fonts, JSON-LD and zero PreFooter match spec', () => {
  const deckMap = new Map(loadDeck());
  const doc = parse(read('services.html'));
  assert.equal(cleanText(doc.querySelector('head title')), deckMap.get('services.meta.title'));
  assert.equal(
    doc.querySelector('head meta[name="description"]')?.getAttribute('content'),
    deckMap.get('services.meta.description'),
  );
  assert.equal(doc.documentElement.hasAttribute('data-page'), false);
  assert.equal(doc.querySelector('.pre-footer'), null, 'Services uses closing band instead of PreFooter');

  const preloads = [...doc.querySelectorAll('head link[rel="preload"][as="font"]')].map((el) => el.getAttribute('href'));
  assert.deepEqual(preloads, ['/assets/fonts/schibsted-grotesk-latin.woff2']);

  const blocks = [...doc.querySelectorAll('script[type="application/ld+json"]')].map((s) => JSON.parse(s.textContent));
  assert.ok(blocks.some((b) => b['@type'] === 'Service' && b.offers?.price === '600' && b.offers?.priceCurrency === 'USD'));
  assert.equal(blocks.find((b) => b['@type'] === 'FAQPage')?.mainEntity?.length, 6);
});

test('Services body text has no em or en dashes, ships one Navbar island and scrollable comparison table', () => {
  const doc = parse(read('services.html'));
  assert.doesNotMatch(cleanText(doc.body), /[–—]/, 'body text must not contain em or en dashes');
  assert.equal(doc.querySelectorAll('astro-island').length, 1, 'only Navbar should ship as an interactive island');

  const tableWrap = doc.querySelector('#compare table')?.parentElement;
  assert.ok(tableWrap, '#compare table wrapper missing');
  assert.ok((tableWrap.getAttribute('class') || '').split(/\s+/).includes('overflow-x-auto'));

  const imgs = [...doc.querySelectorAll('#scope img')];
  assert.equal(imgs.length, 3, 'expected 3 real Sample Fix thumbnails in #scope');
  for (const img of imgs) {
    assert.ok(Number(img.getAttribute('width')) > 0);
    assert.ok(Number(img.getAttribute('height')) > 0);
    assert.ok((img.getAttribute('alt') || '').trim().length > 5);
  }
});
