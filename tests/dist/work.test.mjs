/*
Program name : work.test.mjs
Description  : Checks the built Work page in dist against the deck and redesign-2 spec.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-06

History
Date          Description                       Programmer name
2026-12-06    Initial Implementation            EPPE
2026-12-07    Squash for launch                 EPPE
2026-12-07    Assert Work images and 5 slots  EPPE
2026-12-08    Assert all 4 website shots      EPPE
2026-12-09    Assert Work SEO and MotoPulse   EPPE
2026-12-09    Assert NCTN Bank and 0 slots    EPPE
2026-12-10    Redesign 2: one token block       EPPE
2026-12-10    Header, footer from siteCopy      EPPE
2026-12-10    Redesign 2: rebuild Work          EPPE
2026-12-10    Sync nav ul & Newsreader font   EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CTA_LABEL, CTA_HREF } from '../../src/site/agreed.mjs';
import { projects } from '../../src/data/projects.js';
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

/* Parses src/site/work-deck.txt into ordered [key, value] entries. */
const loadDeck = () =>
  readFileSync('src/site/work-deck.txt', 'utf8')
    .split(/\r?\n/)
    .filter(Boolean)
    .map((line) => {
      const idx = line.indexOf(': ');
      assert.ok(idx > 0, `invalid deck line: ${line}`);
      return [line.slice(0, idx), line.slice(idx + 2)];
    });

// Keys from work-deck.txt that are attributes or editorial metadata rather than visible body text.
const EXCLUDED_DECK_KEYS = [
  ['work.page.mode', 'page configuration metadata, not body text'],
  ['work.page.role', 'page configuration metadata, not body text'],
  ['work.page.traffic', 'page configuration metadata, not body text'],
  ['work.page.awareness', 'page configuration metadata, not body text'],
  ['work.page.register', 'page configuration metadata, not body text'],
  ['work.page.language', 'HTML lang attribute on root element, not body text'],
  ['work.meta.title', 'head title element, not body text'],
  ['work.meta.description', 'head meta description attribute, not body text'],
  ['work.hero.visual', 'visual slot note, not rendered copy'],
  ['work.featured.visual', 'visual slot note, not rendered copy'],
  ['work.client.visual', 'visual slot note, not rendered copy'],
];

test('every visible value, href and image in work-deck.txt renders in dist/work.html', () => {
  const deck = loadDeck();
  const deckMap = new Map(deck);
  const excludedSet = new Set(EXCLUDED_DECK_KEYS.map(([key]) => key));

  for (const [key] of EXCLUDED_DECK_KEYS) {
    assert.ok(deckMap.has(key), `excluded key must exist in deck: ${key}`);
  }

  const doc = parse(read('work.html'));
  const bodyText = cleanText(doc.body);

  for (const [key, value] of deck) {
    if (excludedSet.has(key)) continue;

    if (key.endsWith('href')) {
      assert.ok(doc.querySelector(`main a[href="${value}"]`), `missing main link href for ${key}: ${value}`);
      continue;
    }

    if (key.endsWith('img')) {
      const img = doc.querySelector(`main img[src="${value}"]`);
      assert.ok(img, `missing image for ${key}: ${value}`);
      assert.ok((img.getAttribute('alt') || '').trim().length > 5, `missing alt text for ${key}: ${value}`);
      continue;
    }

    assert.ok(bodyText.includes(value), `missing deck text for ${key}: ${value}`);
  }
});

test('Work sections run in redesign-2 order with jump chips, 1/5/4 counts and problem-first single-link entries', () => {
  const deckMap = new Map(loadDeck());
  const doc = parse(read('work.html'));

  const sectionIds = [...doc.querySelectorAll('main > section[id]')].map((el) => el.getAttribute('id'));
  assert.deepEqual(sectionIds, ['hero', 'featured', 'client-work', 'own-sites', 'school', 'faq', 'final-cta']);

  const jumps = [...doc.querySelectorAll('#hero nav a')].map((a) => a.getAttribute('href'));
  assert.deepEqual(jumps, ['#client-work', '#own-sites', '#school']);

  const clientCards = [...doc.querySelectorAll('#client-work article')];
  const ownCards = [...doc.querySelectorAll('#own-sites article')];
  const schoolCards = [...doc.querySelectorAll('#school article')];
  assert.equal(clientCards.length, 1, 'expected 1 client entry');
  assert.equal(ownCards.length, 5, 'expected 5 own-site entries');
  assert.equal(schoolCards.length, 4, 'expected 4 school entries');

  assert.equal(cleanText(clientCards[0].querySelector('p')), deckMap.get('work.client.problem'));
  assert.equal(clientCards[0].querySelectorAll('a').length, 1);

  ownCards.forEach((card, i) => {
    const firstP = cleanText(card.querySelector('p'));
    assert.equal(firstP, deckMap.get(`work.own.site${i + 1}problem`), `own card ${i + 1} first p mismatch`);
    assert.equal(card.querySelectorAll('a').length, 1, `own card ${i + 1} must have 1 link`);
  });

  schoolCards.forEach((card, i) => {
    const firstP = cleanText(card.querySelector('p'));
    assert.equal(firstP, deckMap.get(`work.school.proj${i + 1}problem`), `school card ${i + 1} first p mismatch`);
    assert.equal(card.querySelectorAll('a').length, 1, `school card ${i + 1} must have 1 link`);
  });

  assert.ok(doc.querySelector('#school #school-projects'), '#school-projects anchor required for siteCopy figure');
  const a4 = projects.find((p) => p.slug === 'a4-portfolio-bootstrap');
  const a3 = projects.find((p) => p.slug === 'a3-term-by-term-blog');
  assert.equal(schoolCards[2].querySelector('a')?.getAttribute('href'), a4.repo);
  assert.equal(schoolCards[3].querySelector('a')?.getAttribute('href'), a3.href);
});

test('zero Cal.com links remain and FinalCta points to the free site check', () => {
  const doc = parse(read('work.html'));
  assert.equal(doc.querySelectorAll('a[href*="cal.com"]').length, 0);
  const finalCta = doc.querySelector('#final-cta a[data-cta="final"]');
  assert.ok(finalCta);
  assert.equal(textOf(finalCta), CTA_LABEL);
  assert.equal(finalCta.getAttribute('href'), CTA_HREF);
});

test('header nav matches navLinks with Work active and no Contact link; footer matches siteCopy', () => {
  const doc = parse(read('work.html'));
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
      current: slug === 'work' ? 'page' : null,
    })),
  );
  assert.equal(doc.querySelector('header nav ul a[href*="07-contact"]'), null);

  const footerLabels = [...doc.querySelectorAll('footer a')].map((a) => textOf(a));
  assert.deepEqual(footerLabels, siteCopy.footer.links.map((l) => l.label));
});

test('Work meta, fonts, 4-item FAQPage JSON-LD, employer scoping and zero PreFooter match spec', () => {
  const deckMap = new Map(loadDeck());
  const html = read('work.html');
  const doc = parse(html);
  assert.equal(cleanText(doc.querySelector('head title')), deckMap.get('work.meta.title'));
  assert.equal(
    doc.querySelector('head meta[name="description"]')?.getAttribute('content'),
    deckMap.get('work.meta.description'),
  );
  assert.equal(doc.documentElement.hasAttribute('data-page'), false);
  assert.equal(doc.querySelector('.pre-footer'), null);

  const preloads = [...doc.querySelectorAll('head link[rel="preload"][as="font"]')].map((el) => el.getAttribute('href'));
  assert.deepEqual(preloads, ['/assets/fonts/newsreader-latin.woff2']);

  const blocks = [...doc.querySelectorAll('script[type="application/ld+json"]')].map((s) => JSON.parse(s.textContent));
  assert.equal(blocks.find((b) => b['@type'] === 'FAQPage')?.mainEntity?.length, 4);

  assert.doesNotMatch(doc.querySelector('head').innerHTML, /tecadvance/i);
  const clone = parse(html);
  const clientCard = clone.querySelector('#client-work article');
  assert.ok(clientCard?.querySelector('a[href="/08-case-study-tecadvance-blog.html"]'));
  clientCard.remove();
  assert.doesNotMatch(textOf(clone.body), /tecadvance/i, 'Tecadvance must appear only inside client card');
});

test('Work has no em/en dashes, ships one Navbar island, real images and zero NEEDED slots', () => {
  const doc = parse(read('work.html'));
  assert.doesNotMatch(cleanText(doc.body), /[–—]/);
  assert.equal(doc.querySelectorAll('astro-island').length, 1);

  const featImgs = [...doc.querySelectorAll('#featured img')];
  assert.deepEqual(
    featImgs.map((img) => img.getAttribute('src')),
    [
      'assets/shots/samplefix-after-desktop.webp',
      'assets/shots/samplefix-before-phone.webp',
      'assets/shots/samplefix-after-phone.webp',
    ],
  );
  for (const img of doc.querySelectorAll('main img')) {
    assert.ok(Number(img.getAttribute('width')) > 0);
    assert.ok(Number(img.getAttribute('height')) > 0);
    assert.ok((img.getAttribute('alt') || '').trim().length > 5);
  }
  assert.equal(doc.querySelectorAll('main [role="img"]').length, 0);
});
