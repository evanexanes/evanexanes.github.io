/*
Program name : home.test.mjs
Description  : Checks the built Home page in dist against the deck and launch spec.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-05

History
Date          Description                       Programmer name
2026-12-05    Initial Implementation            EPPE
2026-12-05    Check hero and scene images       EPPE
2026-12-05    Check form action and skip link   EPPE
2026-12-05    Guard review fixes in dist HTML   EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SITEMAP_PAGES } from '../../src/site/pages.mjs';
import { SITE } from '../../src/site/address.mjs';
import { HINT_BUILT, BOOKING_LABEL_BUILT } from '../../src/site/agreed.mjs';
import { navLinks } from '../../src/data/navLinks.js';
import { projects } from '../../src/data/projects.js';
import { parse, textOf } from '../../scripts/gates/lib.mjs';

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
  ['home.header.menuclose', 'menu button label shown only after clicking Menu'],
  ['home.header.themelight', 'theme toggle label shown only after switching to dark theme'],
  ['home.hero.visual', 'visual slot note, not rendered copy'],
  ['home.pain.visual', 'visual slot note, not rendered copy'],
  ['home.proof.bodylater', 'future copy reserved for when the Sample Fix page ships'],
  ['home.proof.visual', 'visual slot note, not rendered copy'],
  ['home.value.visual', 'visual slot note, not rendered copy'],
  ['home.value.h2later', 'future copy reserved for when the Sample Fix page ships'],
  ['home.value.bodylater', 'future copy reserved for when the Sample Fix page ships'],
  ['home.value.linklater', 'future copy reserved for when the Sample Fix page ships'],
  ['home.value.visuallater', 'visual slot note for future Sample Fix page'],
  ['home.how.visual', 'visual slot note, not rendered copy'],
  ['home.compare.visual', 'visual slot note, not rendered copy'],
  ['home.projects.searchplaceholder', 'input placeholder attribute, not element text'],
  ['home.projects.empty', 'empty state message shown only when search yields no matches'],
  ['home.repos.loading', 'status text shown only after clicking the repositories button'],
  ['home.repos.h3', 'heading shown only after clicking and loading repositories'],
  ['home.repos.updated', 'date label inside repository cards shown only after loading'],
  ['home.repos.error', 'error message shown only after a failed repository request'],
  ['home.repos.errorlink', 'link text inside repository error shown only after failure'],
  ['home.about.visual', 'visual slot note, not rendered copy'],
  ['home.closer.visual', 'visual slot note, not rendered copy'],
  ['home.form.nameplaceholder', 'input placeholder attribute, not element text'],
  ['home.form.emailplaceholder', 'input placeholder attribute, not element text'],
  ['home.form.errname', 'validation error shown only after invalid form submit'],
  ['home.form.erremail', 'validation error shown only after invalid form submit'],
  ['home.form.errmessage', 'validation error shown only after invalid form submit'],
  ['home.form.sending', 'status and button label shown only while form submission sends'],
  ['home.form.success', 'confirmation text shown only after successful form submission'],
  ['home.form.error', 'failure message shown only after failed form submission'],
];

const LIST_KEYS = new Set(['home.header.nav', 'home.projects.filters', 'home.closer.links']);
const GROUP_KEYS = new Set(['home.about.group1', 'home.about.group2', 'home.about.group3', 'home.about.group4']);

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

    if (GROUP_KEYS.has(key)) {
      const colonIdx = value.indexOf(': ');
      assert.ok(colonIdx > 0, `expected group colon in ${key}`);
      const groupLabel = value.slice(0, colonIdx);
      const items = value.slice(colonIdx + 2).split('; ').map((s) => s.trim());
      assert.ok(bodyText.includes(groupLabel), `missing group label for ${key}: ${groupLabel}`);
      for (const item of items) {
        assert.ok(bodyText.includes(item), `missing skill item for ${key}: ${item}`);
      }
      continue;
    }

    if (LIST_KEYS.has(key)) {
      for (const item of value.split('; ').map((s) => s.trim())) {
        assert.ok(bodyText.includes(item), `missing list item for ${key}: ${item}`);
      }
      continue;
    }

    assert.ok(bodyText.includes(value), `missing deck text for ${key}: ${value}`);
  }
});

test('the nine Home section ids exist in the approved order', () => {
  const doc = parse(read('index.html'));
  const sectionIds = [...doc.querySelectorAll('main section[id]')].map((el) => el.getAttribute('id'));
  assert.deepEqual(sectionIds, [
    'hero',
    'problems',
    'work',
    'sample-fix',
    'steps',
    'who-for',
    'projects',
    'about',
    'contact',
  ]);
});

test('at most 3 links to cal.com, each labelled Book a 30-minute call', () => {
  const doc = parse(read('index.html'));
  const calLinks = [...doc.querySelectorAll('a[href*="cal.com"]')];
  assert.ok(calLinks.length >= 1 && calLinks.length <= 3, `expected 1 to 3 cal.com links, got ${calLinks.length}`);
  for (const link of calLinks) {
    const label = textOf(link);
    assert.ok(
      label === BOOKING_LABEL_BUILT || label === `${BOOKING_LABEL_BUILT} ${HINT_BUILT}`,
      `unexpected cal.com link label: ${label}`,
    );
  }
});

test('header nav links match navLinks labels and hrefs', () => {
  const doc = parse(read('index.html'));
  const headerLinks = [...doc.querySelectorAll('header nav a')].map((a) => ({
    label: textOf(a),
    href: a.getAttribute('href'),
  }));
  assert.deepEqual(
    headerLinks,
    navLinks.map(({ label, href }) => ({ label, href })),
  );
});

test('JSON-LD has WebSite and Person without FAQPage, verification tag and #work exist', () => {
  const doc = parse(read('index.html'));
  const blocks = [...doc.querySelectorAll('script[type="application/ld+json"]')].map((s) => JSON.parse(s.textContent));
  assert.ok(blocks.some((b) => b['@type'] === 'WebSite'), 'WebSite JSON-LD missing');
  assert.ok(blocks.some((b) => b['@type'] === 'Person'), 'Person JSON-LD missing');
  assert.equal(blocks.some((b) => b['@type'] === 'FAQPage'), false, 'FAQPage JSON-LD must be absent');
  assert.equal(
    doc.querySelector('meta[name="google-site-verification"]')?.getAttribute('content'),
    'V8Ij0IRw4OIReeMF7ARoFBfzGRkun07FTJAzCcN3qXA',
  );
  assert.ok(doc.querySelector('#work'), 'element with id="work" missing');
});

test('Home ships exactly four astro-island elements', () => {
  const doc = parse(read('index.html'));
  assert.equal(doc.querySelectorAll('astro-island').length, 4);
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
    (article) => article.querySelector(`a[href="${project08.href}"]`),
  );
  assert.ok(card08, '08 case-study project card missing');
  assert.equal(textOf(card08.querySelector('h3')), project08.title);

  // Remove the 08 card title text nodes (h3 and link sr-only span) and verify no other visible mention remains.
  const clone = parse(html);
  const cloneCard = [...clone.querySelectorAll('article')].find(
    (article) => article.querySelector(`a[href="${project08.href}"]`),
  );
  cloneCard.querySelector('h3').remove();
  for (const sr of cloneCard.querySelectorAll('a .sr-only')) {
    assert.equal(textOf(sr), `: ${project08.title}`);
    sr.remove();
  }
  assert.doesNotMatch(textOf(clone.body), /tecadvance/i);
});

test('privacy.html includes the updated Home and Contact forms sentence', () => {
  const txt = textOf(parse(read('privacy.html')).querySelector('main'));
  assert.ok(txt.includes('the forms on the Home and Contact pages'));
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

test('Home head preloads Outfit and Inter fonts and neither Newsreader nor DM Sans', () => {
  const doc = parse(read('index.html'));
  const preloads = [...doc.querySelectorAll('head link[rel="preload"][as="font"]')].map((el) => el.getAttribute('href'));
  assert.deepEqual(preloads, [
    'assets/fonts/outfit-latin.woff2',
    'assets/fonts/inter-latin.woff2',
  ]);
  for (const href of preloads) {
    assert.doesNotMatch(href, /newsreader|dm-sans/i);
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

test('Hero and WhoFor ship real WebP images with dimensions, alt text and no dashed boxes', () => {
  const doc = parse(read('index.html'));
  const heroImg = doc.querySelector('#hero img');
  assert.ok(heroImg, 'hero image missing');
  assert.equal(heroImg.getAttribute('src'), 'assets/shots/hero-desk.webp');
  assert.equal(heroImg.getAttribute('loading'), 'eager');
  assert.equal(
    heroImg.getAttribute('fetchpriority') ?? heroImg.getAttribute('fetchPriority'),
    'high',
  );
  assert.ok(Number(heroImg.getAttribute('width')) > 0);
  assert.ok(Number(heroImg.getAttribute('height')) > 0);
  assert.ok((heroImg.getAttribute('alt') || '').trim().length > 10);

  const sceneImgs = [...doc.querySelectorAll('#who-for img')];
  assert.equal(sceneImgs.length, 4, 'expected 4 scene images in #who-for');
  for (const img of sceneImgs) {
    assert.match(img.getAttribute('src') || '', /^assets\/shots\/scene-[a-z]+\.webp$/);
    assert.equal(img.getAttribute('loading'), 'lazy');
    assert.equal(Number(img.getAttribute('width')), 640);
    assert.equal(Number(img.getAttribute('height')), 480);
    assert.ok((img.getAttribute('alt') || '').trim().length > 10);
  }

  assert.equal(doc.querySelectorAll('.border-dashed').length, 0, 'empty dashed picture boxes remain');
});

test('Contact form posts to Web3Forms with JS off and skip link stays hidden until focused', () => {
  const doc = parse(read('index.html'));
  const form = doc.querySelector('#contact form');
  assert.ok(form, 'contact form missing');
  assert.equal(form.getAttribute('action'), 'https://api.web3forms.com/submit');
  assert.equal((form.getAttribute('method') || '').toLowerCase(), 'post');
  assert.equal(form.hasAttribute('novalidate') || form.hasAttribute('noValidate'), false, 'SSR form must omit novalidate for no-JS fallback');
  assert.ok(form.querySelector('input[type="hidden"][name="access_key"]')?.getAttribute('value'));
  assert.equal(form.querySelector('input[type="hidden"][name="from_name"]')?.getAttribute('value'), 'Portfolio contact form');
  for (const name of ['name', 'email', 'message']) {
    const field = form.querySelector(`[name="${name}"]`);
    assert.ok(field?.hasAttribute('required'), `${name} should carry required for no-JS fallback`);
  }

  const skip = doc.querySelector('header a[href="#main"]');
  assert.ok(skip, 'skip link missing');
  const classes = (skip.getAttribute('class') || '').split(/\s+/);
  assert.equal(classes.includes('px-4'), false, 'skip link padding must be focus-only');
  assert.equal(classes.includes('py-[10px]'), false, 'skip link padding must be focus-only');
});

test('Review fixes: RepoList live region, clean island props and scrollable readings tables', () => {
  const doc = parse(read('index.html'));
  assert.equal(
    doc.querySelectorAll('#projects [role="status"]').length,
    2,
    'ProjectGrid and RepoList must both mount persistent role="status" regions in SSR HTML',
  );
  for (const island of doc.querySelectorAll('astro-island')) {
    assert.doesNotMatch(
      island.getAttribute('props') || '',
      /tecadvance/i,
      'astro-island props must not serialize redundant project data',
    );
  }
  for (const id of ['work', 'sample-fix']) {
    const wrap = doc.querySelector(`#${id} table`)?.parentElement;
    assert.ok(wrap, `#${id} table wrapper missing`);
    const cls = (wrap.getAttribute('class') || '').split(/\s+/);
    assert.ok(cls.includes('overflow-x-auto'), `#${id} table wrapper must use overflow-x-auto`);
    assert.equal(cls.includes('overflow-hidden'), false, `#${id} table wrapper must not clip with overflow-hidden`);
  }
});
