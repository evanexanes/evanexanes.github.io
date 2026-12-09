/*
Program name : services.test.mjs
Description  : Checks the built Services page in dist against the deck and redesign-2 spec.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-06

History
Date          Description                       Programmer name
2026-12-06    Initial Implementation            EPPE
2026-12-07    Squash for launch                 EPPE
2026-12-10    Redesign 2: one token block       EPPE
2026-12-10    Header, footer from siteCopy      EPPE
2026-12-10    Drop deleted header/footer keys   EPPE
2026-12-10    Redesign 2: rebuild Services      EPPE
2026-12-10    Sync ladder, 6 imgs, nav, font  EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CTA_LABEL, CTA_HREF } from '../../src/site/agreed.mjs';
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

// Keys from services-deck.txt that are attributes or metadata rather than visible body text.
const EXCLUDED_DECK_KEYS = [
  ['services.page.mode', 'page configuration metadata, not body text'],
  ['services.page.role', 'page configuration metadata, not body text'],
  ['services.page.traffic', 'page configuration metadata, not body text'],
  ['services.page.awareness', 'page configuration metadata, not body text'],
  ['services.page.register', 'page configuration metadata, not body text'],
  ['services.page.language', 'HTML lang attribute on root element, not body text'],
  ['services.meta.title', 'head title element, not body text'],
  ['services.meta.description', 'head meta description attribute, not body text'],
];

const HERO_STAT_KEYS = new Set(['services.hero.stat1', 'services.hero.stat2']);
const LADDER_STEP_KEYS = new Set(['services.ladder.step1', 'services.ladder.step2', 'services.ladder.step3']);
const OUTCOME_KEYS = new Set([
  'services.fix.outcome1',
  'services.fix.outcome2',
  'services.fix.outcome3',
  'services.fix.outcome4',
  'services.fix.outcome5',
]);
const TIMELINE_STEP_KEYS = new Set([
  'services.fix.step1',
  'services.fix.step2',
  'services.fix.step3',
  'services.fix.step4',
  'services.fix.step5',
  'services.fix.step6',
]);
const SAFETY_NODE_KEYS = new Set([
  'services.fix.node1',
  'services.fix.node2',
  'services.fix.node3',
  'services.fix.node4',
  'services.fix.node5',
]);
const REBUILD_ROW_KEYS = new Set([
  'services.rebuild.row1',
  'services.rebuild.row2',
  'services.rebuild.row3',
  'services.rebuild.row4',
  'services.rebuild.row5',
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

    if (HERO_STAT_KEYS.has(key)) {
      const parts = value.split(' | ').map((s) => s.trim());
      assert.equal(parts.length, 2, `expected 2 pipe parts in ${key}`);
      for (const part of parts) assert.ok(bodyText.includes(part), `missing stat part for ${key}: ${part}`);
      continue;
    }

    if (LADDER_STEP_KEYS.has(key)) {
      const parts = value.split(' | ').map((s) => s.trim());
      assert.equal(parts.length, 4, `expected 4 pipe parts in ${key}`);
      for (const part of parts) assert.ok(bodyText.includes(part), `missing ladder part for ${key}: ${part}`);
      continue;
    }

    if (OUTCOME_KEYS.has(key)) {
      const parts = value.split(' | ').map((s) => s.trim());
      assert.equal(parts.length, 2, `expected 2 pipe parts in ${key}`);
      assert.ok(bodyText.includes(parts[0]), `missing outcome title for ${key}`);
      assert.ok(bodyText.includes(parts[1]), `missing outcome body for ${key}`);
      continue;
    }

    if (SAFETY_NODE_KEYS.has(key)) {
      const parts = value.split(' | ').map((s) => s.trim());
      assert.equal(parts.length, 3, `expected 3 pipe parts in ${key}`);
      for (const part of parts) assert.ok(bodyText.includes(part), `missing safety node part for ${key}: ${part}`);
      continue;
    }

    if (TIMELINE_STEP_KEYS.has(key)) {
      const parts = value.split(' | ').map((s) => s.trim());
      assert.equal(parts.length, 3, `expected 3 pipe parts in ${key}`);
      assert.ok(bodyText.includes(parts[0]), `missing stage for ${key}`);
      assert.ok(bodyText.includes(parts[1].replace(/^You:\s*/, '')), `missing Your part for ${key}`);
      assert.ok(bodyText.includes(parts[2].replace(/^Me:\s*/, '')), `missing My part for ${key}`);
      continue;
    }

    if (REBUILD_ROW_KEYS.has(key)) {
      const parts = value.split(' | ').map((s) => s.trim());
      assert.equal(parts.length, 3, `expected 3 pipe parts in ${key}`);
      assert.ok(bodyText.includes(parts[0]), `missing criteria for ${key}`);
      assert.ok(bodyText.includes(parts[1].replace(/^Website Fix:\s*/, '')), `missing Fix cell for ${key}`);
      assert.ok(bodyText.includes(parts[2].replace(/^Rebuild:\s*/, '')), `missing Rebuild cell for ${key}`);
      continue;
    }

    if (key === 'services.fit.not') {
      for (const raw of value.split('; ')) {
        const item = raw.trim().replace(/\.$/, '');
        assert.ok(bodyText.includes(item), `missing fit exclusion item: ${item}`);
      }
      continue;
    }

    assert.ok(bodyText.includes(value), `missing deck text for ${key}: ${value}`);
  }
});

test('the seven Services sections exist in the redesign-2 order without a price-card grid', () => {
  const doc = parse(read('services.html'));
  const sectionIds = [...doc.querySelectorAll('main > section[id]')].map((el) => el.getAttribute('id'));
  assert.deepEqual(sectionIds, ['hero', 'figures', 'fix', 'rebuild', 'fit', 'faq', 'final-cta']);

  const fixText = cleanText(doc.querySelector('#fix'));
  for (const required of ['USD 600', 'USD 300', '14 days', 'Your part', '3 working days']) {
    assert.ok(fixText.includes(required), `#fix missing required phrase: ${required}`);
  }
  assert.ok(doc.querySelector('#fix #steps'), '#fix #steps anchor required for /services.html#steps link');
  assert.equal(doc.querySelector('#terms'), null, 'old separate #terms section should not exist');
  assert.equal(doc.querySelectorAll('#fix [data-price-card]').length, 0, 'no price-card grid in #fix');
});

test('zero Cal.com links remain and hero plus final CTAs point to the free site check', () => {
  const doc = parse(read('services.html'));
  assert.equal(doc.querySelectorAll('a[href*="cal.com"]').length, 0, 'no Cal.com links allowed');

  const heroCta = doc.querySelector('#hero a[data-cta="hero"]');
  assert.ok(heroCta, 'hero CTA link missing');
  assert.equal(textOf(heroCta), CTA_LABEL);
  assert.equal(heroCta.getAttribute('href'), CTA_HREF);

  const secondary = doc.querySelector('#hero a[href="/sample-fix.html"]');
  assert.ok(secondary, 'secondary hero link to /sample-fix.html missing');

  const finalCta = doc.querySelector('#final-cta a[data-cta="final"]');
  assert.ok(finalCta, 'final CTA link missing');
  assert.equal(textOf(finalCta), CTA_LABEL);
  assert.equal(finalCta.getAttribute('href'), CTA_HREF);
});

test('header nav matches navLinks with Services active and no Contact link; footer links match siteCopy', () => {
  const doc = parse(read('services.html'));
  const headerLinks = [...doc.querySelectorAll('header nav ul a')].map((a) => ({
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
  assert.equal(doc.querySelector('header nav ul a[href*="07-contact"]'), null, 'header nav must exclude Contact');

  const footerLabels = [...doc.querySelectorAll('footer a')].map((a) => textOf(a));
  assert.deepEqual(
    footerLabels,
    siteCopy.footer.links.map((l) => l.label),
  );
});

test('Services meta, fonts, JSON-LD Service+Offer and 5-item FAQPage match spec', () => {
  const deckMap = new Map(loadDeck());
  const doc = parse(read('services.html'));
  assert.equal(cleanText(doc.querySelector('head title')), deckMap.get('services.meta.title'));
  assert.equal(
    doc.querySelector('head meta[name="description"]')?.getAttribute('content'),
    deckMap.get('services.meta.description'),
  );
  assert.equal(doc.documentElement.hasAttribute('data-page'), false);
  assert.equal(doc.querySelector('.pre-footer'), null);

  const preloads = [...doc.querySelectorAll('head link[rel="preload"][as="font"]')].map((el) => el.getAttribute('href'));
  assert.deepEqual(preloads, ['/assets/fonts/newsreader-latin.woff2']);

  const blocks = [...doc.querySelectorAll('script[type="application/ld+json"]')].map((s) => JSON.parse(s.textContent));
  assert.ok(blocks.some((b) => b['@type'] === 'Service' && b.offers?.price === '600' && b.offers?.priceCurrency === 'USD'));
  assert.equal(blocks.find((b) => b['@type'] === 'FAQPage')?.mainEntity?.length, 5);
});

test('Services body has no em/en dashes, ships one Navbar island, scrollable rebuild table and real thumbnails', () => {
  const doc = parse(read('services.html'));
  assert.doesNotMatch(cleanText(doc.body), /[–—]/, 'body text must not contain em or en dashes');
  assert.equal(doc.querySelectorAll('astro-island').length, 1, 'only Navbar should ship as an interactive island');

  const tableWrap = doc.querySelector('#rebuild table')?.parentElement;
  assert.ok(tableWrap, '#rebuild table wrapper missing');
  assert.ok((tableWrap.getAttribute('class') || '').split(/\s+/).includes('overflow-x-auto'));

  const imgs = [...doc.querySelectorAll('#fix img')];
  assert.equal(imgs.length, 6, 'expected 6 real Sample Fix visuals and thumbnails in #fix');
  for (const img of imgs) {
    assert.ok(Number(img.getAttribute('width')) > 0);
    assert.ok(Number(img.getAttribute('height')) > 0);
    assert.ok((img.getAttribute('alt') || '').trim().length > 5);
  }
});
