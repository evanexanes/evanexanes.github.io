/*
Program name : work.test.mjs
Description  : Checks the built Work page in dist against the deck and styled spec.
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

// Keys from work-deck.txt that are not static visible body text in dist/work.html.
const EXCLUDED_DECK_KEYS = [
  ['work.page.mode', 'page configuration metadata, not body text'],
  ['work.page.role', 'page configuration metadata, not body text'],
  ['work.page.traffic', 'page configuration metadata, not body text'],
  ['work.page.awareness', 'page configuration metadata, not body text'],
  ['work.page.register', 'page configuration metadata, not body text'],
  ['work.page.language', 'HTML lang attribute on root element, not body text'],
  ['work.meta.title', 'head title element, not body text'],
  ['work.meta.description', 'head meta description attribute, not body text'],
  ['work.cta.fud', 'hero-CTA FUD note omitted because Work caps booking links at header and closing'],
  ['work.hero.visual', 'visual slot note, not rendered copy'],
  ['work.proof.visual', 'visual slot note, not rendered copy'],
  ['work.value.visual', 'visual slot note, not rendered copy'],
  ['work.compare.visual', 'visual slot note, not rendered copy'],
  ['work.team.visual', 'visual slot note, not rendered copy'],
  ['work.closer.visual', 'visual slot note, not rendered copy'],
];

const CARD_KEYS = new Set([
  'work.compare.site1',
  'work.compare.site2',
  'work.compare.site3',
  'work.compare.site4',
  'work.team.proj1',
  'work.team.proj2',
]);

test('every visible value in work-deck.txt appears verbatim in dist/work.html', () => {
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

    if (key === 'work.header.nav') {
      for (const item of value.split('; ').map((s) => s.trim())) {
        assert.ok(bodyText.includes(item), `missing nav item for ${key}: ${item}`);
      }
      continue;
    }

    if (key === 'work.hero.strip') {
      const colonIdx = value.indexOf(': ');
      const prefix = value.slice(0, colonIdx + 1);
      const chips = value
        .slice(colonIdx + 2)
        .replace(/\.$/, '')
        .split('; ')
        .map((s) => s.trim());
      assert.ok(bodyText.includes(prefix), `missing prefix for ${key}: ${prefix}`);
      for (const chip of chips) {
        assert.ok(bodyText.includes(chip), `missing jump chip for ${key}: ${chip}`);
      }
      continue;
    }

    if (CARD_KEYS.has(key)) {
      const parts = value.split(' | ').map((s) => s.trim());
      assert.equal(parts.length, 6, `expected 6 pipe parts in ${key}`);
      const [title, tag, desc, linkLabel, href, media] = parts;
      assert.ok(bodyText.includes(title), `missing card title for ${key}: ${title}`);
      assert.ok(bodyText.includes(tag), `missing card tag for ${key}: ${tag}`);
      assert.ok(bodyText.includes(desc), `missing card body for ${key}: ${desc}`);
      assert.ok(bodyText.includes(linkLabel), `missing card link for ${key}: ${linkLabel}`);
      assert.ok(doc.querySelector(`main a[href="${href}"]`), `missing card href for ${key}: ${href}`);
      if (media.startsWith('[NEEDED:')) {
        assert.ok(bodyText.includes(media), `missing slot label for ${key}: ${media}`);
      } else {
        const img = doc.querySelector(`main img[src="${media}"]`);
        assert.ok(img, `missing image for ${key}: ${media}`);
        assert.ok((img.getAttribute('alt') || '').trim().length > 5, `missing alt text for ${key}: ${media}`);
      }
      continue;
    }

    if (key === 'work.how.visual') {
      if (value.startsWith('assets/')) {
        const img = doc.querySelector(`main img[src="${value}"]`);
        assert.ok(img, `missing image for ${key}: ${value}`);
        assert.ok((img.getAttribute('alt') || '').trim().length > 5, `missing alt text for ${key}: ${value}`);
      } else {
        assert.ok(bodyText.includes(value), `missing slot label for ${key}: ${value}`);
      }
      continue;
    }

    assert.ok(bodyText.includes(value), `missing deck text for ${key}: ${value}`);
  }
});

test('the seven Work section ids exist in the approved order', () => {
  const doc = parse(read('work.html'));
  const sectionIds = [...doc.querySelectorAll('main section[id]')].map((el) => el.getAttribute('id'));
  assert.deepEqual(sectionIds, [
    'intro',
    'sample-fix',
    'client-work',
    'websites',
    'this-site',
    'school',
    'closing',
  ]);
});

test('exactly 1 booking link to cal.com, labelled Book a 30-minute call and opening safely', () => {
  const doc = parse(read('work.html'));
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

test('header nav matches navLinks with Work active and no Contact link; footer matches agreed order', () => {
  const doc = parse(read('work.html'));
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
      current: slug === 'work' ? 'page' : null,
    })),
  );
  assert.equal(doc.querySelector('header nav a[href*="07-contact"]'), null, 'header nav must exclude Contact');

  const footerLabels = [...doc.querySelectorAll('footer a')].map((a) => textOf(a));
  assert.deepEqual(
    footerLabels,
    siteCopy.footer.links.map((l) => l.label),
  );
});

test('Work meta, fonts, empty JSON-LD, employer scoping and zero PreFooter match spec', () => {
  const deckMap = new Map(loadDeck());
  const html = read('work.html');
  const doc = parse(html);
  assert.equal(cleanText(doc.querySelector('head title')), deckMap.get('work.meta.title'));
  assert.equal(
    doc.querySelector('head meta[name="description"]')?.getAttribute('content'),
    deckMap.get('work.meta.description'),
  );
  assert.equal(doc.documentElement.hasAttribute('data-page'), false);
  assert.equal(doc.querySelector('.pre-footer'), null, 'Work uses closing strip instead of PreFooter');
  assert.equal(doc.querySelectorAll('script[type="application/ld+json"]').length, 0, 'Work JSON-LD stays empty');

  const preloads = [...doc.querySelectorAll('head link[rel="preload"][as="font"]')].map((el) => el.getAttribute('href'));
  assert.deepEqual(preloads, ['/assets/fonts/schibsted-grotesk-latin.woff2']);

  assert.doesNotMatch(doc.querySelector('head').innerHTML, /tecadvance/i);
  const clone = parse(html);
  const clientCard = clone.querySelector('#client-work article');
  assert.ok(clientCard?.querySelector('a[href="08-case-study-tecadvance-blog.html"]'));
  clientCard.remove();
  assert.doesNotMatch(textOf(clone.body), /tecadvance/i, 'Tecadvance must appear only inside page 08 card');
});

test('Work has no em/en dashes, ships one Navbar island, real images and zero NEEDED slots', () => {
  const doc = parse(read('work.html'));
  assert.doesNotMatch(cleanText(doc.body), /[–—]/, 'body text must not contain em or en dashes');
  assert.equal(doc.querySelectorAll('astro-island').length, 1, 'only Navbar should ship as an interactive island');

  const imgs = [...doc.querySelectorAll('#sample-fix img')];
  assert.deepEqual(
    imgs.map((img) => img.getAttribute('src')),
    [
      'assets/shots/samplefix-after-desktop.webp',
      'assets/shots/samplefix-before-phone.webp',
      'assets/shots/samplefix-after-phone.webp',
    ],
  );
  for (const img of imgs) {
    assert.ok(Number(img.getAttribute('width')) > 0);
    assert.ok(Number(img.getAttribute('height')) > 0);
    assert.ok((img.getAttribute('alt') || '').trim().length > 5);
  }

  const websiteImgs = [...doc.querySelectorAll('#websites img')];
  assert.deepEqual(
    websiteImgs.map((img) => img.getAttribute('src')),
    [
      'assets/shots/corporate-home-desktop.webp',
      'assets/shots/personal-home-desktop.webp',
      'assets/shots/blog-home-desktop.webp',
      'assets/shots/shop-home-desktop.webp',
    ],
  );
  for (const img of websiteImgs) {
    assert.equal(Number(img.getAttribute('width')), 1280);
    assert.equal(Number(img.getAttribute('height')), 800);
    assert.ok((img.getAttribute('alt') || '').trim().length > 5);
  }

  const seoImg = doc.querySelector('#this-site img');
  assert.ok(seoImg, 'Work SEO section must render live PageSpeed image');
  assert.equal(seoImg.getAttribute('src'), 'assets/shots/portfolio-pagespeed-mobile.webp');
  assert.equal(Number(seoImg.getAttribute('width')), 1280);
  assert.equal(Number(seoImg.getAttribute('height')), 800);
  assert.ok((seoImg.getAttribute('alt') || '').trim().length > 5);

  const schoolImgs = [...doc.querySelectorAll('#school img')];
  assert.deepEqual(
    schoolImgs.map((img) => img.getAttribute('src')),
    ['assets/shots/motopulse-alerts-desktop.webp', 'assets/shots/nctn-main-menu-desktop.webp'],
  );
  for (const img of schoolImgs) {
    assert.equal(Number(img.getAttribute('width')), 1280);
    assert.equal(Number(img.getAttribute('height')), 800);
    assert.ok((img.getAttribute('alt') || '').trim().length > 5);
  }

  assert.equal(doc.querySelectorAll('main [role="img"]').length, 0, 'expected zero remaining NEEDED slots on Work');
});
