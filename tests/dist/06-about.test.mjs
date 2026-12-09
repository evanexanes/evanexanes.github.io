/*
Program name : 06-about.test.mjs
Description  : Checks the built About page in dist against the deck, certificates and rules.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-06

History
Date          Description                       Programmer name
2026-12-06    Initial Implementation            EPPE
2026-12-07    Rename deck keys to lower case    EPPE
2026-12-09    Assert About workspace image      EPPE
2026-12-10    Redesign 2: one token block       EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { HINT_BUILT, BOOKING_LABEL_BUILT } from '../../src/site/agreed.mjs';
import { CAL_URL } from '../../src/data/booking.js';
import { navLinks } from '../../src/data/navLinks.js';
import { homeCopy } from '../../src/data/homeCopy.js';
import { certificates } from '../../src/data/certificates.js';
import { parse, textOf } from '../../scripts/gates/lib.mjs';

/* Reads a built HTML file from dist. */
const read = (file) => readFileSync(`dist/${file}`, 'utf8');

/* Merges entity text nodes and normalizes punctuation spacing introduced when textOf joins inline nodes. */
const cleanText = (node) => {
  node.normalize();
  return textOf(node).replace(/\s+([,.;:!?)])/g, '$1');
};

/* Parses src/site/06-about-deck.txt into ordered [key, value] entries. */
const loadDeck = () =>
  readFileSync('src/site/06-about-deck.txt', 'utf8')
    .split(/\r?\n/)
    .filter(Boolean)
    .map((line) => {
      const idx = line.indexOf(': ');
      assert.ok(idx > 0, `invalid deck line: ${line}`);
      return [line.slice(0, idx), line.slice(idx + 2)];
    });

// Keys from 06-about-deck.txt that are not static visible body text in dist/06-about.html.
const EXCLUDED_DECK_KEYS = [
  ['about.page.mode', 'page configuration metadata, not body text'],
  ['about.page.role', 'page configuration metadata, not body text'],
  ['about.page.traffic', 'page configuration metadata, not body text'],
  ['about.page.awareness', 'page configuration metadata, not body text'],
  ['about.page.register', 'page configuration metadata, not body text'],
  ['about.page.language', 'HTML lang attribute on root element, not body text'],
  ['about.meta.title', 'head title element, not body text'],
  ['about.meta.description', 'head meta description attribute, not body text'],
  ['about.cta.fud', 'same copy rendered in closing card as about.closer.fud; hero omits CTA per 2-link cap'],
  ['about.header.menuclose', 'menu button label shown only after clicking Menu'],
  ['about.header.themelight', 'theme toggle label shown only after switching to dark theme'],
  ['about.hero.visual', 'visual slot note, not rendered copy'],
  ['about.glance.visual', 'visual slot note, not rendered copy'],
  ['about.tools.visual', 'visual slot note, not rendered copy'],
  ['about.edu.certsbody', 'placeholder marker replaced by the real 33 certificates list'],
  ['about.edu.visual', 'visual slot note, not rendered copy'],
  ['about.code.visual', 'placeholder marker replaced by the verbatim MotoPulse_UX.py get_tasks_by_priority function'],
  ['about.closer.visual', 'visual slot note, not rendered copy'],
  ['about.footer.role', 'shared Denim Footer displays brand name and 9 links without subtitle'],
];

const SEMICOLON_LIST_KEYS = new Set(['about.header.nav', 'about.footer.pages', 'about.footer.links']);
const PIPE_STEP_KEYS = new Set(['about.how.step1', 'about.how.step2', 'about.how.step3']);
const PIPE_TRIPLE_KEYS = new Set([
  'about.glance.row1',
  'about.glance.row2',
  'about.glance.row3',
  'about.glance.row4',
  'about.edu.school1',
  'about.edu.school2',
]);
const TOOL_GROUP_KEYS = new Set([
  'about.tools.group1',
  'about.tools.group2',
  'about.tools.group3',
  'about.tools.group4',
]);

test('every non-excluded value in 06-about-deck.txt appears verbatim in dist/06-about.html', () => {
  const deck = loadDeck();
  const deckMap = new Map(deck);
  const excludedSet = new Set(EXCLUDED_DECK_KEYS.map(([key]) => key));

  for (const [key] of EXCLUDED_DECK_KEYS) {
    assert.ok(deckMap.has(key), `excluded key must exist in deck: ${key}`);
  }

  const doc = parse(read('06-about.html'));
  const bodyText = cleanText(doc.body);

  for (const [key, value] of deck) {
    if (excludedSet.has(key)) continue;

    if (SEMICOLON_LIST_KEYS.has(key)) {
      for (const item of value.split('; ').map((s) => s.trim())) {
        assert.ok(bodyText.includes(item), `missing list item for ${key}: ${item}`);
      }
      continue;
    }

    if (PIPE_STEP_KEYS.has(key)) {
      const [title, body] = value.split(' | ').map((s) => s.trim());
      assert.ok(bodyText.includes(title), `missing step title for ${key}: ${title}`);
      assert.ok(bodyText.includes(body), `missing step body for ${key}: ${body}`);
      continue;
    }

    if (PIPE_TRIPLE_KEYS.has(key)) {
      const parts = value.split(' | ').map((s) => s.trim());
      assert.equal(parts.length, 3, `expected 3 pipe parts in ${key}`);
      for (const part of parts) {
        if (part.startsWith('assets/')) {
          assert.ok(doc.querySelector(`main img[src="${part}"]`), `missing image for ${key}: ${part}`);
        } else {
          assert.ok(bodyText.includes(part), `missing part for ${key}: ${part}`);
        }
      }
      continue;
    }

    if (TOOL_GROUP_KEYS.has(key)) {
      const [groupLabel, rawItems] = value.split(' | ').map((s) => s.trim());
      assert.ok(bodyText.includes(groupLabel), `missing tool group for ${key}: ${groupLabel}`);
      for (const item of rawItems.split('; ').map((s) => s.trim())) {
        assert.ok(bodyText.includes(item), `missing tool chip for ${key}: ${item}`);
      }
      continue;
    }

    if (key === 'about.how.visual') {
      const [ref, caption] = value.split(' | ').map((s) => s.trim());
      if (ref.startsWith('assets/')) {
        const img = doc.querySelector(`main img[src="${ref}"]`);
        assert.ok(img, `missing image for ${key}: ${ref}`);
        assert.ok(Number(img.getAttribute('width')) > 0, `missing width for ${key}: ${ref}`);
        assert.ok(Number(img.getAttribute('height')) > 0, `missing height for ${key}: ${ref}`);
        assert.ok((img.getAttribute('alt') || '').trim().length > 5, `missing alt text for ${key}: ${ref}`);
        assert.equal(img.getAttribute('alt'), caption, `alt mismatch for ${key}`);
      } else {
        assert.ok(bodyText.includes(ref), `missing slot label for ${key}: ${ref}`);
        assert.ok(bodyText.includes(caption), `missing slot caption for ${key}: ${caption}`);
      }
      continue;
    }

    assert.ok(bodyText.includes(value), `missing deck text for ${key}: ${value}`);
  }
});

test('the seven About section ids exist in the approved order', () => {
  const doc = parse(read('06-about.html'));
  const sectionIds = [...doc.querySelectorAll('main section[id]')].map((el) => el.getAttribute('id'));
  assert.deepEqual(sectionIds, [
    'hero',
    'how-i-work',
    'at-a-glance',
    'tools',
    'education',
    'where-i-started',
    'closing',
  ]);
});

test('exactly 2 booking links to cal.com, labelled Book a 30-minute call and zero in footer', () => {
  const doc = parse(read('06-about.html'));
  const calLinks = [...doc.querySelectorAll('a[href*="cal.com"]')];
  assert.equal(calLinks.length, 2, `expected 2 cal.com links, got ${calLinks.length}`);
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

test('header nav matches navLinks with About active and no Contact link; footer matches agreed order', () => {
  const doc = parse(read('06-about.html'));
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
      current: slug === 'about' ? 'page' : null,
    })),
  );
  assert.equal(doc.querySelector('header nav a[href*="07-contact"]'), null, 'header nav must exclude Contact');

  const footerLabels = [...doc.querySelectorAll('footer a')].map((a) => textOf(a));
  assert.deepEqual(
    footerLabels,
    homeCopy.footer.links.map((l) => l.label),
  );
});

test('About meta, ProfilePage JSON-LD, 33 certificates, MotoPulse code and zero employer name match spec', () => {
  const deckMap = new Map(loadDeck());
  const html = read('06-about.html');
  const doc = parse(html);

  assert.equal(cleanText(doc.querySelector('head title')), deckMap.get('about.meta.title'));
  assert.equal(
    doc.querySelector('head meta[name="description"]')?.getAttribute('content'),
    deckMap.get('about.meta.description'),
  );
  assert.equal(doc.documentElement.hasAttribute('data-page'), false);
  assert.equal(doc.querySelector('.pre-footer'), null, 'About uses closing card instead of PreFooter');

  const preloads = [...doc.querySelectorAll('head link[rel="preload"][as="font"]')].map((el) => el.getAttribute('href'));
  assert.deepEqual(preloads, ['/assets/fonts/schibsted-grotesk-latin.woff2']);

  const blocks = [...doc.querySelectorAll('script[type="application/ld+json"]')].map((s) => JSON.parse(s.textContent));
  assert.equal(blocks.length, 1);
  assert.equal(blocks[0]['@type'], 'ProfilePage');
  assert.equal(blocks[0].mainEntity?.['@type'], 'Person');

  assert.doesNotMatch(html, /tecadvance/i, 'employer name must not appear anywhere on About');
  assert.doesNotMatch(cleanText(doc.body), /[–—]/, 'body text must not contain em or en dashes');
  assert.equal(doc.querySelectorAll('astro-island').length, 1, 'only Navbar should ship as an interactive island');

  const certList = doc.querySelector('details#cert-list');
  assert.ok(certList, 'folded certificate list missing');
  assert.equal(certList.hasAttribute('open'), false, 'certificate list should start folded');
  assert.equal(doc.querySelectorAll('.cert-topic').length, 4, 'expected 4 certificate subject tiles');
  for (const cert of certificates) {
    assert.ok(
      certList.querySelector(`a[href="${cert.pdf}"]`),
      `missing certificate PDF link: ${cert.pdf}`,
    );
  }

  const codeText = doc.querySelector('#where-i-started pre code')?.textContent || '';
  assert.ok(codeText.includes('def get_tasks_by_priority'), 'MotoPulse get_tasks_by_priority snippet missing');
  assert.ok(codeText.includes('heapq.heappush'), 'MotoPulse heapq usage missing');

  const img = doc.querySelector('#how-i-work img[src="assets/shots/about-workspace.webp"]');
  assert.ok(img, 'working workspace image missing');
  assert.equal(Number(img.getAttribute('width')), 1200);
  assert.equal(Number(img.getAttribute('height')), 900);
  assert.ok((img.getAttribute('alt') || '').trim().length > 5);
  assert.equal(doc.querySelectorAll('#how-i-work [role="img"]').length, 0, 'no open slot should remain on About');
});
