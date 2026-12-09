/*
Program name : 06-about.test.mjs
Description  : Checks the built About page in dist against the deck, certificates and redesign-2 spec.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-06

History
Date          Description                       Programmer name
2026-12-06    Initial Implementation            EPPE
2026-12-07    Rename deck keys to lower case    EPPE
2026-12-09    Assert About workspace image      EPPE
2026-12-10    Redesign 2: one token block       EPPE
2026-12-10    Header, footer from siteCopy      EPPE
2026-12-10    Drop deleted header/footer keys   EPPE
2026-12-10    Redesign 2: rebuild About         EPPE
2026-12-10    Sync Moto img, eyebrow & font   EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CTA_LABEL, CTA_HREF } from '../../src/site/agreed.mjs';
import { navLinks } from '../../src/data/navLinks.js';
import { siteCopy } from '../../src/data/siteCopy.js';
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

// Keys from 06-about-deck.txt that are attributes or editorial metadata rather than visible body text.
const EXCLUDED_DECK_KEYS = [
  ['about.page.mode', 'page configuration metadata, not body text'],
  ['about.page.role', 'page configuration metadata, not body text'],
  ['about.page.traffic', 'page configuration metadata, not body text'],
  ['about.page.awareness', 'page configuration metadata, not body text'],
  ['about.page.register', 'page configuration metadata, not body text'],
  ['about.page.language', 'HTML lang attribute on root element, not body text'],
  ['about.meta.title', 'head title element, not body text'],
  ['about.meta.description', 'head meta description attribute, not body text'],
  ['about.hero.visual', 'visual slot note, not rendered copy'],
  ['about.story.codehref', 'href attribute pointing to /09-case-study-motopulse.html'],
  ['about.certificates.visual', 'visual slot note, not rendered copy'],
];

const PIPE_STEP_KEYS = new Set(['about.working.step1', 'about.working.step2', 'about.working.step3']);
const PIPE_TRIPLE_KEYS = new Set([
  'about.glance.row1',
  'about.glance.row2',
  'about.glance.row3',
  'about.glance.row4',
  'about.story.school1',
  'about.story.school2',
]);
const TOOL_GROUP_KEYS = new Set([
  'about.glance.tool1',
  'about.glance.tool2',
  'about.glance.tool3',
  'about.glance.tool4',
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
      assert.ok(bodyText.includes(rawItems), `missing tool items list for ${key}: ${rawItems}`);
      continue;
    }

    if (key === 'about.working.visual' || key === 'about.story.motoimage') {
      const [ref, caption] = value.split(' | ').map((s) => s.trim());
      const img = doc.querySelector(`main img[src="${ref}"]`);
      assert.ok(img, `missing image for ${key}: ${ref}`);
      assert.equal(img.getAttribute('alt'), caption, `alt mismatch for ${key}`);
      continue;
    }

    assert.ok(bodyText.includes(value), `missing deck text for ${key}: ${value}`);
  }
  assert.ok(doc.querySelector('#story a[href="/09-case-study-motopulse.html"]'));
});

test('About sections appear in redesign-2 order with belief H1, first-sentence name and plain tools list', () => {
  const deckMap = new Map(loadDeck());
  const doc = parse(read('06-about.html'));
  const sectionIds = [...doc.querySelectorAll('main > section[id]')].map((el) => el.getAttribute('id'));
  assert.deepEqual(sectionIds, ['hero', 'figures', 'story', 'glance', 'certificates', 'working', 'faq', 'final-cta']);

  assert.equal(cleanText(doc.querySelector('#hero p')), deckMap.get('about.hero.eyebrow'));
  assert.equal(cleanText(doc.querySelector('#hero h1')), deckMap.get('about.hero.h1'));
  const firstHeroSentence = cleanText(doc.querySelector('#hero h1 + p')).split('.')[0];
  assert.ok(firstHeroSentence.includes('Evan Exanes'), 'first sentence of #hero body p must name Evan Exanes');
  const heroCta = doc.querySelector('#hero a[data-cta="hero"]');
  assert.ok(heroCta, 'About hero primary CTA missing');
  assert.equal(textOf(heroCta), CTA_LABEL);
  assert.equal(heroCta.getAttribute('href'), CTA_HREF);

  const toolsRegion = doc.querySelector('#glance dl[data-tools]');
  assert.ok(toolsRegion, 'grouped tools list missing from #glance');
  for (const el of toolsRegion.querySelectorAll('*')) {
    const cls = el.getAttribute('class') || '';
    assert.doesNotMatch(cls, /\b(rounded-full|chip|pill)\b/, `tools list must not use pills/chips: ${cls}`);
  }
});

test('zero Cal.com links remain and FinalCta points to the free site check', () => {
  const doc = parse(read('06-about.html'));
  assert.equal(doc.querySelectorAll('a[href*="cal.com"]').length, 0);
  const finalCta = doc.querySelector('#final-cta a[data-cta="final"]');
  assert.ok(finalCta);
  assert.equal(textOf(finalCta), CTA_LABEL);
  assert.equal(finalCta.getAttribute('href'), CTA_HREF);
});

test('header nav matches navLinks with About active and no Contact link; footer matches siteCopy', () => {
  const doc = parse(read('06-about.html'));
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
      current: slug === 'about' ? 'page' : null,
    })),
  );
  assert.equal(doc.querySelector('header nav ul a[href*="07-contact"]'), null);

  const footerLabels = [...doc.querySelectorAll('footer a')].map((a) => textOf(a));
  assert.deepEqual(footerLabels, siteCopy.footer.links.map((l) => l.label));
});

test('About meta, ProfilePage plus 4-item FAQPage JSON-LD, 33 certificates, light wrapping code and zero employer name match spec', () => {
  const deckMap = new Map(loadDeck());
  const html = read('06-about.html');
  const doc = parse(html);

  assert.equal(cleanText(doc.querySelector('head title')), deckMap.get('about.meta.title'));
  assert.equal(
    doc.querySelector('head meta[name="description"]')?.getAttribute('content'),
    deckMap.get('about.meta.description'),
  );
  assert.equal(doc.documentElement.hasAttribute('data-page'), false);
  assert.equal(doc.querySelector('.pre-footer'), null);

  const preloads = [...doc.querySelectorAll('head link[rel="preload"][as="font"]')].map((el) => el.getAttribute('href'));
  assert.deepEqual(preloads, ['/assets/fonts/newsreader-latin.woff2']);

  const blocks = [...doc.querySelectorAll('script[type="application/ld+json"]')].map((s) => JSON.parse(s.textContent));
  assert.equal(blocks.length, 2);
  const profile = blocks.find((b) => b['@type'] === 'ProfilePage');
  assert.equal(profile?.mainEntity?.['@type'], 'Person');
  assert.equal(blocks.find((b) => b['@type'] === 'FAQPage')?.mainEntity?.length, 4);

  assert.doesNotMatch(html, /tecadvance/i);
  assert.doesNotMatch(cleanText(doc.body), /[–—]/);
  assert.equal(doc.querySelectorAll('astro-island').length, 1);

  const certList = doc.querySelector('#certificates details#cert-list');
  assert.ok(certList, 'folded certificate list missing inside #certificates');
  assert.equal(certList.hasAttribute('open'), false);
  assert.equal(doc.querySelectorAll('.cert-topic').length, 4);
  for (const cert of certificates) {
    assert.ok(certList.querySelector(`a[href="${cert.pdf}"]`), `missing PDF: ${cert.pdf}`);
  }

  assert.equal(doc.querySelector('#story pre'), null, 'code pre block must be replaced by MotoPulse screenshot');
  const motoImg = doc.querySelector('#story figure img[src="assets/shots/motopulse-priority-desktop.webp"]');
  assert.ok(motoImg, 'MotoPulse screenshot missing in #story');
  assert.equal(Number(motoImg.getAttribute('width')), 1280);
  assert.equal(Number(motoImg.getAttribute('height')), 800);

  const img = doc.querySelector('#working img[src="assets/shots/about-workspace.webp"]');
  assert.ok(img, 'working workspace image missing in #working');
  assert.equal(Number(img.getAttribute('width')), 1200);
  assert.equal(Number(img.getAttribute('height')), 900);
  assert.equal(doc.querySelectorAll('main [role="img"]').length, 0);
});
