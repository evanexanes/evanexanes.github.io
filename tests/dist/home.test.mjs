/*
Program name : home.test.mjs
Description  : Checks the built Home page in dist against the deck and redesign-2 spec.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-05

History
Date          Description                       Programmer name
2026-12-05    Initial Implementation            EPPE
2026-12-05    Check hero and scene images       EPPE
2026-12-05    Check form action and skip link   EPPE
2026-12-05    Guard review fixes in dist HTML   EPPE
2026-12-06    Check Home has no form            EPPE
2026-12-06    Count three Home islands          EPPE
2026-12-07    Squash for launch                 EPPE
2026-12-10    Redesign 2: one token block       EPPE
2026-12-10    Test redesign-2 Home build        EPPE
2026-12-10    Sync articles, nav ul & font    EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SITEMAP_PAGES } from '../../src/site/pages.mjs';
import { SITE } from '../../src/site/address.mjs';
import { CTA_LABEL, CTA_HREF } from '../../src/site/agreed.mjs';
import { navLinks } from '../../src/data/navLinks.js';
import { projects } from '../../src/data/projects.js';
import { parse, textOf } from '../../scripts/gates/lib.mjs';

/* True when the page's HTML source contains the text. */
const bodyHas = (doc, text) => doc.documentElement.outerHTML.includes(text);

/* Reads a built HTML file from dist. */
const read = (file) => readFileSync(`dist/${file}`, 'utf8');

/* Merges entity text nodes and normalizes punctuation spacing introduced when textOf joins inline nodes. */
const cleanText = (node) => {
  // The HTML parser keeps entities such as &#x27; as separate text nodes, so normalize before textOf joins nodes with spaces.
  node.normalize();
  return textOf(node).replace(/\s+([,.;:!?)])/g, '$1');
};

/* Parses src/site/home-deck.txt into ordered [key, value] entries. */
const loadDeck = () => readFileSync('src/site/home-deck.txt', 'utf8')
  .split(/\r?\n/)
  .filter(Boolean)
  .map((line) => {
    const idx = line.indexOf(': ');
    assert.ok(idx > 0, `invalid deck line: ${line}`);
    return [line.slice(0, idx), line.slice(idx + 2)];
  });

// Keys from home-deck.txt that are not static visible text in dist/index.html.
const EXCLUDED_DECK_KEYS = [
  ['home.page.mode', 'page configuration metadata, not body text'],
  ['home.page.role', 'page configuration metadata, not body text'],
  ['home.page.traffic', 'page configuration metadata, not body text'],
  ['home.page.awareness', 'page configuration metadata, not body text'],
  ['home.page.register', 'page configuration metadata, not body text'],
  ['home.page.language', 'HTML lang attribute on root element, not body text'],
  ['home.meta.title', 'head title element, not body text'],
  ['home.meta.description', 'head meta description attribute, not body text'],
  ['home.hero.visual', 'visual slot note, not rendered copy'],
  ['home.proof.visual', 'visual slot note, not rendered copy'],
  ['home.about.visual', 'visual slot note, not rendered copy'],
];

const HREF_KEYS = new Set([
  'home.steps.restorehref',
  'home.proof.href',
  'home.recent.allhref',
  'home.about.codehref',
  'home.about.href',
  'home.faq.a2href',
  'home.faq.a3href',
]);

test('Gate 1 parity: every visible value in home-deck.txt appears in dist/index.html', () => {
  const deck = loadDeck();
  const deckMap = new Map(deck);
  const excludedSet = new Set(EXCLUDED_DECK_KEYS.map(([key]) => key));

  for (const [key] of EXCLUDED_DECK_KEYS) {
    assert.ok(deckMap.has(key), `excluded key must exist in deck: ${key}`);
  }

  const doc = parse(read('index.html'));
  const bodyText = cleanText(doc.body);

  for (const [key, value] of deck) {
    if (excludedSet.has(key)) continue;

    if (HREF_KEYS.has(key)) {
      assert.ok(doc.querySelector(`main a[href="${value}"]`), `missing link href for ${key}: ${value}`);
      continue;
    }

    if (key === 'home.recent.slugs') {
      const recentText = cleanText(doc.querySelector('#recent-work'));
      for (const slug of value.split('; ').map((s) => s.trim())) {
        const project = projects.find((p) => p.slug === slug);
        assert.ok(project, `unknown recent slug: ${slug}`);
        assert.ok(recentText.includes(project.title), `missing recent project title for ${slug}: ${project.title}`);
      }
      continue;
    }

    assert.ok(bodyText.includes(value), `missing deck text for ${key}: ${value}`);
  }
});

test('Home sections run in the spec order', () => {
  const doc = parse(read('index.html'));
  const sectionIds = [...doc.querySelectorAll('main > section')].map((el) => el.getAttribute('id'));
  assert.deepEqual(sectionIds, [
    'hero',
    'figures',
    'problem',
    'outcome',
    'steps',
    'cta-band-1',
    'proof',
    'cta-band-2',
    'recent-work',
    'who-for',
    'articles',
    'about',
    'faq',
    'final-cta',
  ]);
  assert.equal(doc.querySelectorAll('#articles article').length, 3, 'expected 3 Home article teaser cards');
});

test('Home shows no generated image', () => {
  const html = read('index.html');
  const doc = parse(html);
  assert.doesNotMatch(html, /hero-desk|scene-/i);
  assert.equal(doc.querySelectorAll('#who-for img').length, 0);
  assert.equal(doc.querySelectorAll('.border-dashed').length, 0, 'empty dashed picture boxes remain');
});

test('the hero holds the phone readings card and the Sample Fix shot', () => {
  const doc = parse(read('index.html'));
  const heroImg = doc.querySelector('#hero img');
  assert.ok(heroImg, 'hero image missing');
  assert.equal(heroImg.getAttribute('src'), 'assets/shots/samplefix-after-desktop.webp');
  assert.equal(Number(heroImg.getAttribute('width')), 1440);
  assert.equal(Number(heroImg.getAttribute('height')), 900);
  assert.equal(heroImg.getAttribute('loading'), 'eager');
  assert.equal(
    heroImg.getAttribute('fetchpriority') ?? heroImg.getAttribute('fetchPriority'),
    'high',
  );
  assert.ok((heroImg.getAttribute('alt') || '').trim().length > 10);

  const heroText = cleanText(doc.querySelector('#hero'));
  assert.ok(heroText.includes('Practice site on a phone, 4 December 2026'));
  const dlText = cleanText(doc.querySelector('#hero dl'));
  for (const text of ['PageSpeed score:', '78 to 85', 'Main content shows:', '5.3 s to 4.0 s']) {
    assert.ok(dlText.includes(text), `missing readings card text: ${text}`);
  }

  const cta = doc.querySelector('#hero a[data-cta="hero"]');
  assert.ok(cta, 'hero CTA missing');
  assert.equal(textOf(cta), CTA_LABEL);
  assert.equal(cta.getAttribute('href'), CTA_HREF);

  const secondary = doc.querySelector('#hero a[href="/sample-fix.html"]');
  assert.ok(secondary, 'hero secondary link missing');
  assert.equal(textOf(secondary), 'See the Sample Fix');

  assert.equal(doc.querySelectorAll('a[href*="cal.com"]').length, 0, 'Cal.com links must be removed from Home');
});

test('recent work shows three case-study cards', () => {
  const doc = parse(read('index.html'));
  const cards = [...doc.querySelectorAll('#recent-work article')];
  assert.equal(cards.length, 3);
  const links = [...doc.querySelectorAll('#recent-work article a')];
  assert.equal(links.length, 3);
  for (const link of links) {
    assert.match(link.getAttribute('href') || '', /case-study-[^/]+\.html$/);
  }
  const allLink = doc.querySelector('#recent-work a[href="/work.html"]');
  assert.ok(allLink, 'See all projects link missing');
  assert.equal(textOf(allLink), 'See all projects');
});

test('header nav links match navLinks labels and hrefs', () => {
  const doc = parse(read('index.html'));
  const headerLinks = [...doc.querySelectorAll('header nav ul a')].map((a) => ({
    label: textOf(a),
    href: a.getAttribute('href'),
  }));
  assert.deepEqual(
    headerLinks,
    navLinks.map(({ label, href }) => ({ label, href })),
  );
});

test('Home FAQ is in JSON-LD along with WebSite, Person and verification tag', () => {
  const doc = parse(read('index.html'));
  const blocks = [...doc.querySelectorAll('script[type="application/ld+json"]')].map((s) => JSON.parse(s.textContent));
  assert.ok(blocks.some((b) => b['@type'] === 'WebSite'), 'WebSite JSON-LD missing');
  assert.ok(blocks.some((b) => b['@type'] === 'Person'), 'Person JSON-LD missing');
  const faqBlocks = blocks.filter((b) => b['@type'] === 'FAQPage');
  assert.equal(faqBlocks.length, 1, 'expected exactly one FAQPage JSON-LD block');
  assert.ok(faqBlocks[0].mainEntity.length >= 3 && faqBlocks[0].mainEntity.length <= 5);
  assert.equal(doc.querySelectorAll('#faq details[name="faq"]').length, faqBlocks[0].mainEntity.length);
  assert.equal(
    doc.querySelector('meta[name="google-site-verification"]')?.getAttribute('content'),
    'V8Ij0IRw4OIReeMF7ARoFBfzGRkun07FTJAzCcN3qXA',
  );
});

test('Home ships exactly one astro-island element: Navbar', () => {
  const doc = parse(read('index.html'));
  assert.equal(doc.querySelectorAll('astro-island').length, 1);
});

test('Tecadvance appears only as the 08 project card title and never in head, JSON-LD or about', () => {
  const html = read('index.html');
  const doc = parse(html);

  assert.doesNotMatch(doc.querySelector('head').innerHTML, /tecadvance/i);
  for (const script of doc.querySelectorAll('script[type="application/ld+json"]')) {
    assert.doesNotMatch(script.textContent, /tecadvance/i);
  }

  const about = doc.querySelector('#about');
  assert.ok(about, '#about section missing');
  assert.doesNotMatch(textOf(about), /tecadvance/i);

  for (const el of doc.body.querySelectorAll('[alt], [title], [aria-label], [placeholder]')) {
    for (const attr of ['alt', 'title', 'aria-label', 'placeholder']) {
      const val = el.getAttribute(attr);
      if (val) assert.doesNotMatch(val, /tecadvance/i, `${attr} must not mention Tecadvance`);
    }
  }

  const project08 = projects.find((p) => p.slug === '08-tecadvance-blog');
  assert.ok(project08, 'projects.js entry for 08 missing');

  const card08 = [...doc.querySelectorAll('article')].find(
    (article) => article.querySelector(`a[href$="${project08.href}"]`),
  );
  assert.ok(card08, '08 case-study project card missing');
  assert.equal(textOf(card08.querySelector('h3')), project08.title);

  // Remove the 08 card title text nodes (h3 and link sr-only span) and verify no other visible mention remains.
  const clone = parse(html);
  const cloneCard = [...clone.querySelectorAll('article')].find(
    (article) => article.querySelector(`a[href$="${project08.href}"]`),
  );
  cloneCard.querySelector('h3').remove();
  for (const sr of cloneCard.querySelectorAll('a .sr-only')) {
    assert.equal(textOf(sr), `: ${project08.title}`);
    sr.remove();
  }
  assert.doesNotMatch(textOf(clone.body), /tecadvance/i);
});

test('every other page in SITEMAP_PAGES has a link whose href resolves to Home', () => {
  for (const slug of SITEMAP_PAGES.filter((s) => s !== 'index')) {
    const doc = parse(read(`${slug}.html`));
    const hrefs = [...doc.querySelectorAll('a[href]')].map((a) => a.getAttribute('href'));
    const hasHomeLink = hrefs.some((href) => {
      try {
        const resolved = new URL(href, `${SITE}/${slug}.html`);
        return resolved.origin === SITE && (resolved.pathname === '/' || resolved.pathname === '/index.html');
      } catch {
        return false;
      }
    });
    assert.ok(hasHomeLink, `${slug}.html has no link resolving to Home`);
  }
});

test('Home head preloads only the heading font, never a retired one', () => {
  const doc = parse(read('index.html'));
  const preloads = [...doc.querySelectorAll('head link[rel="preload"][as="font"]')].map((el) => el.getAttribute('href'));
  assert.deepEqual(preloads, [
    '/assets/fonts/newsreader-latin.woff2',
  ]);
  for (const href of preloads) {
    assert.doesNotMatch(href, /schibsted-grotesk|dm-sans|outfit|inter-latin/i);
  }
});

test('Home title and meta description match home.meta in the deck', () => {
  const deckMap = new Map(loadDeck());
  const doc = parse(read('index.html'));
  assert.equal(cleanText(doc.querySelector('head title')), deckMap.get('home.meta.title'));
  assert.equal(
    doc.querySelector('head meta[name="description"]')?.getAttribute('content'),
    deckMap.get('home.meta.description'),
  );
});

test('dist/index.html contains no unfilled placeholders', () => {
  assert.equal(read('index.html').includes('{{'), false, 'Home must contain no {{ placeholders');
});

test('Home has no form, links to Contact and Sample Fix, keeps skip link focus-only and proof table scrollable', () => {
  const doc = parse(read('index.html'));
  assert.equal(doc.querySelectorAll('form').length, 0, 'Home must have no form');
  assert.equal(doc.querySelectorAll('input, textarea').length, 0, 'Home must have no fields');
  assert.ok(!bodyHas(doc, 'api.web3forms.com'), 'Home must not mention the form service');

  const finalLinks = [...doc.querySelectorAll('#final-cta a')];
  assert.equal(finalLinks.length, 1);
  assert.equal(finalLinks[0].getAttribute('href'), CTA_HREF);

  const readLink = [...doc.querySelectorAll('#proof a')].find((a) => textOf(a) === 'Read the whole Sample Fix');
  assert.equal(readLink?.getAttribute('href'), '/sample-fix.html');

  const skip = doc.querySelector('header a[href="#main"]');
  assert.ok(skip, 'skip link missing');
  const classes = (skip.getAttribute('class') || '').split(/\s+/);
  assert.equal(classes.includes('px-4'), false, 'skip link padding must be focus-only');
  assert.equal(classes.includes('py-[10px]'), false, 'skip link padding must be focus-only');

  const wrap = doc.querySelector('#proof table')?.parentElement;
  assert.ok(wrap, '#proof table wrapper missing');
  const cls = (wrap.getAttribute('class') || '').split(/\s+/);
  assert.ok(cls.includes('overflow-x-auto'), '#proof table wrapper must use overflow-x-auto');
  assert.equal(cls.includes('overflow-hidden'), false, '#proof table wrapper must not clip with overflow-hidden');
});
