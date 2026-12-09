/*
Program name : privacy.test.mjs
Description  : Checks the built Privacy page in dist against Shared Copy, chrome and zero-Cal rules.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-06

History
Date          Description                       Programmer name
2026-12-06    Initial Implementation            EPPE
2026-12-06    Expect the one-form sentence      EPPE
2026-12-06    Ignore sr-only text in deck       EPPE
2026-12-07    Squash for launch                 EPPE
2026-12-10    Redesign 2: one token block       EPPE
2026-12-10    Header, footer from siteCopy      EPPE
2026-12-10    Drop deleted header/footer keys   EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { navLinks } from '../../src/data/navLinks.js';
import { siteCopy } from '../../src/data/siteCopy.js';
import { parse, textOf } from '../../scripts/gates/lib.mjs';

/* Reads a built HTML file from dist. */
const read = (file) => readFileSync(`dist/${file}`, 'utf8');

/* Merges entity text nodes and normalizes punctuation spacing introduced when textOf joins inline nodes. */
const cleanText = (node) => {
  node.normalize();
  // Screen-reader-only hints are not deck copy, so they are removed before the comparison.
  for (const sr of node.querySelectorAll('.sr-only')) sr.remove();
  return textOf(node).replace(/\s+([,.;:!?)])/g, '$1');
};

/* Parses src/site/privacy-deck.txt into ordered [key, value] entries. */
const loadDeck = () =>
  readFileSync('src/site/privacy-deck.txt', 'utf8')
    .split(/\r?\n/)
    .filter(Boolean)
    .map((line) => {
      const idx = line.indexOf(': ');
      assert.ok(idx > 0, `invalid deck line: ${line}`);
      return [line.slice(0, idx), line.slice(idx + 2)];
    });

// Keys from privacy-deck.txt that are not static visible body text in dist/privacy.html.
const EXCLUDED_DECK_KEYS = [
  ['privacy.page.mode', 'page configuration metadata, not body text'],
  ['privacy.page.role', 'page configuration metadata, not body text'],
  ['privacy.page.traffic', 'page configuration metadata, not body text'],
  ['privacy.page.awareness', 'page configuration metadata, not body text'],
  ['privacy.page.register', 'page configuration metadata, not body text'],
  ['privacy.page.language', 'HTML lang attribute on root element, not body text'],
  ['privacy.meta.title', 'head title element, not body text'],
  ['privacy.meta.description', 'head meta description attribute, not body text'],
];

const SEMICOLON_LIST_KEYS = new Set([]);

test('every non-excluded value in privacy-deck.txt appears verbatim in dist/privacy.html', () => {
  const deck = loadDeck();
  const deckMap = new Map(deck);
  const excludedSet = new Set(EXCLUDED_DECK_KEYS.map(([key]) => key));

  for (const [key] of EXCLUDED_DECK_KEYS) {
    assert.ok(deckMap.has(key), `excluded key must exist in deck: ${key}`);
  }

  const doc = parse(read('privacy.html'));
  const bodyText = cleanText(doc.body);

  for (const [key, value] of deck) {
    if (excludedSet.has(key)) continue;

    if (SEMICOLON_LIST_KEYS.has(key)) {
      for (const item of value.split('; ').map((s) => s.trim())) {
        assert.ok(bodyText.includes(item), `missing list item for ${key}: ${item}`);
      }
      continue;
    }

    assert.ok(bodyText.includes(value), `missing deck text for ${key}: ${value}`);
  }
});

test('Privacy renders the full 8-paragraph notice and zero Cal.com links anywhere', () => {
  const doc = parse(read('privacy.html'));
  const txt = cleanText(doc.querySelector('main'));
  for (const phrase of [
    'GitHub Pages',
    'the form on the Contact page',
    'Web3Forms',
    'Cal.com',
    'stays switched off until you click to load it',
    'never sent anywhere',
    'no analytics, no advertising trackers and no tracking cookies',
    'delete a message you sent',
  ]) {
    assert.ok(txt.includes(phrase), phrase);
  }
  assert.equal(doc.querySelectorAll('a[href*="cal.com/evan-exanes"]').length, 0, 'Privacy must have 0 Cal.com booking links');
  assert.deepEqual(
    [...doc.querySelectorAll('a[href*="cal.com"]')].map((a) => a.getAttribute('href')),
    ['https://cal.com/privacy'],
  );
  assert.equal(doc.querySelector('.pre-footer'), null, 'Privacy has no PreFooter');
});

test('header nav matches navLinks with no Contact link and footer matches agreed order', () => {
  const doc = parse(read('privacy.html'));
  const headerLinks = [...doc.querySelectorAll('header nav a')].map((a) => ({
    label: textOf(a),
    href: a.getAttribute('href'),
    current: a.getAttribute('aria-current'),
  }));
  assert.deepEqual(
    headerLinks,
    navLinks.map(({ label, href }) => ({
      label,
      href,
      current: null,
    })),
  );
  assert.equal(doc.querySelector('header nav a[href*="07-contact"]'), null, 'header nav must exclude Contact');

  const footerLabels = [...doc.querySelectorAll('footer a')].map((a) => textOf(a));
  assert.deepEqual(
    footerLabels,
    siteCopy.footer.links.map((l) => l.label),
  );
});

test('Privacy meta, fonts, empty JSON-LD and single Navbar island match spec', () => {
  const deckMap = new Map(loadDeck());
  const html = read('privacy.html');
  const doc = parse(html);

  assert.equal(cleanText(doc.querySelector('head title')), deckMap.get('privacy.meta.title'));
  assert.equal(
    doc.querySelector('head meta[name="description"]')?.getAttribute('content'),
    deckMap.get('privacy.meta.description'),
  );
  assert.equal(doc.documentElement.hasAttribute('data-page'), false);
  assert.equal(doc.querySelectorAll('script[type="application/ld+json"]').length, 0, 'Privacy has no JSON-LD');

  const preloads = [...doc.querySelectorAll('head link[rel="preload"][as="font"]')].map((el) => el.getAttribute('href'));
  assert.deepEqual(preloads, ['/assets/fonts/schibsted-grotesk-latin.woff2']);

  assert.doesNotMatch(html, /tecadvance/i, 'employer name must not appear on Privacy');
  assert.doesNotMatch(cleanText(doc.body), /[–—]/, 'body text must not contain em or en dashes');
  assert.equal(doc.querySelectorAll('astro-island').length, 1, 'only Navbar should ship as an interactive island');
});
