/*
Program name : 07-contact.test.mjs
Description  : Checks the built Contact page in dist against the deck, 4-field form and rules.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-06

History
Date          Description                       Programmer name
2026-12-06    Initial Implementation            EPPE
2026-12-07    Rename deck keys to lower case    EPPE
2026-12-10    Redesign 2: one token block       EPPE
2026-12-10    Header, footer from siteCopy      EPPE
2026-12-10    Redesign 2: rebuild Contact       EPPE
2026-12-10    Sync stepper, nav ul & font     EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CTA_LABEL } from '../../src/site/agreed.mjs';
import { WEB3FORMS_KEY } from '../../src/lib/contact.js';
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

/* Parses src/site/07-contact-deck.txt into ordered [key, value] entries. */
const loadDeck = () =>
  readFileSync('src/site/07-contact-deck.txt', 'utf8')
    .split(/\r?\n/)
    .filter(Boolean)
    .map((line) => {
      const idx = line.indexOf(': ');
      assert.ok(idx > 0, `invalid deck line: ${line}`);
      return [line.slice(0, idx), line.slice(idx + 2)];
    });

// Keys from 07-contact-deck.txt that are runtime messages, metadata or hrefs.
const EXCLUDED_DECK_KEYS = [
  ['contact.page.mode', 'page configuration metadata, not body text'],
  ['contact.page.role', 'page configuration metadata, not body text'],
  ['contact.page.traffic', 'page configuration metadata, not body text'],
  ['contact.page.awareness', 'page configuration metadata, not body text'],
  ['contact.page.register', 'page configuration metadata, not body text'],
  ['contact.page.language', 'HTML lang attribute on root element, not body text'],
  ['contact.meta.title', 'head title element, not body text'],
  ['contact.meta.description', 'head meta description attribute, not body text'],
  ['contact.form.errname', 'validation string reserved for form error handling'],
  ['contact.form.erremail', 'validation string reserved for form error handling'],
  ['contact.form.errwebsite', 'validation string displayed on invalid website submission'],
  ['contact.form.sending', 'button text shown during active async submission'],
  ['contact.form.success', 'status message displayed by contact-form.js after successful send'],
  ['contact.form.error', 'status message displayed by contact-form.js after failed send'],
  ['contact.form.notelinkhref', 'href attribute pointing to /privacy.html'],
];

const NEXT_STEP_KEYS = new Set(['contact.next.step1', 'contact.next.step2', 'contact.next.step3']);

test('every non-excluded value in 07-contact-deck.txt appears verbatim in dist/07-contact.html', () => {
  const deck = loadDeck();
  const deckMap = new Map(deck);
  const excludedSet = new Set(EXCLUDED_DECK_KEYS.map(([key]) => key));

  for (const [key] of EXCLUDED_DECK_KEYS) {
    assert.ok(deckMap.has(key), `excluded key must exist in deck: ${key}`);
  }

  const doc = parse(read('07-contact.html'));
  const bodyText = cleanText(doc.body);

  for (const [key, value] of deck) {
    if (excludedSet.has(key)) continue;
    if (NEXT_STEP_KEYS.has(key)) {
      const parts = value.split(' | ').map((s) => s.trim());
      assert.equal(parts.length, 3, `expected 3 pipe parts in ${key}`);
      for (const part of parts) assert.ok(bodyText.includes(part), `missing step part for ${key}: ${part}`);
      continue;
    }
    assert.ok(bodyText.includes(value.trim()), `missing deck text for ${key}: ${value}`);
  }
  assert.ok(doc.querySelector('main a[href="/privacy.html"]'), 'Privacy notice href missing');
});

test('Contact has two sections in order (contact, faq) and no #final-cta, map, iframe or Cal.com', () => {
  const doc = parse(read('07-contact.html'));
  const sectionIds = [...doc.querySelectorAll('main > section[id]')].map((el) => el.getAttribute('id'));
  assert.deepEqual(sectionIds, ['contact', 'faq']);

  assert.equal(doc.querySelector('#final-cta'), null, 'Contact must have no #final-cta');
  assert.equal(doc.querySelectorAll('iframe').length, 0, 'no iframes allowed');
  assert.equal(doc.querySelector('[data-map-src]'), null, 'no map element allowed');
  assert.equal(doc.querySelectorAll('a[href*="cal.com"]').length, 0, 'no Cal.com links allowed');

  const bodyText = cleanText(doc.body);
  assert.ok(bodyText.includes('Metro Manila, Philippines'));
  assert.ok(bodyText.includes('UTC+8 all year, with no daylight saving'));
  assert.doesNotMatch(read('07-contact.html'), /taguig/i, 'street/city subdivision must stay out of Contact');
});

test('header nav matches navLinks with header CTA marked current, no Contact link and footer matches siteCopy', () => {
  const doc = parse(read('07-contact.html'));
  const headerLinks = [...doc.querySelectorAll('header nav ul a')].map((a) => ({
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
  assert.equal(doc.querySelector('header nav ul a[href*="07-contact"]'), null, 'header nav must exclude Contact');
  assert.equal(doc.querySelector('header a[data-cta="header"]')?.getAttribute('aria-current'), 'page');

  const footerLabels = [...doc.querySelectorAll('footer a')].map((a) => textOf(a));
  assert.deepEqual(
    footerLabels,
    siteCopy.footer.links.map((l) => l.label),
  );
});

test('Contact meta, 4-item FAQPage JSON-LD and Web3Forms 4-field form match spec', () => {
  const deckMap = new Map(loadDeck());
  const html = read('07-contact.html');
  const doc = parse(html);

  assert.equal(cleanText(doc.querySelector('head title')), deckMap.get('contact.meta.title'));
  assert.equal(
    doc.querySelector('head meta[name="description"]')?.getAttribute('content'),
    deckMap.get('contact.meta.description'),
  );
  assert.equal(doc.documentElement.hasAttribute('data-page'), false);
  assert.equal(doc.querySelector('.pre-footer'), null);

  const preloads = [...doc.querySelectorAll('head link[rel="preload"][as="font"]')].map((el) => el.getAttribute('href'));
  assert.deepEqual(preloads, ['/assets/fonts/newsreader-latin.woff2']);

  const blocks = [...doc.querySelectorAll('script[type="application/ld+json"]')].map((s) => JSON.parse(s.textContent));
  assert.equal(blocks.length, 1);
  assert.equal(blocks[0]['@type'], 'FAQPage');
  assert.equal(blocks[0].mainEntity?.length, 4);

  assert.doesNotMatch(html, /tecadvance/i, 'employer name must not appear on Contact');
  assert.doesNotMatch(cleanText(doc.body), /[–—]/, 'body text must not contain em or en dashes');
  assert.equal(doc.querySelectorAll('astro-island').length, 1, 'only Navbar should ship as an interactive island');

  const form = doc.querySelector('form#contact-form');
  assert.ok(form, 'plain-JS #contact-form missing');
  assert.equal(form.getAttribute('action'), 'https://api.web3forms.com/submit');
  assert.equal((form.getAttribute('method') || '').toLowerCase(), 'post');
  assert.equal(form.querySelector('input[type="hidden"][name="access_key"]')?.getAttribute('value'), WEB3FORMS_KEY);

  for (const name of ['name', 'email', 'website', 'message']) {
    const field = form.querySelector(`[name="${name}"]`);
    assert.ok(field, `missing field ${name}`);
    const id = field.getAttribute('id');
    assert.ok(id && form.querySelector(`label[for="${id}"]`), `missing visible label for ${name}`);
  }
  for (const name of ['name', 'email', 'website']) {
    assert.ok(form.querySelector(`[name="${name}"]`)?.hasAttribute('required'), `${name} should be required`);
  }
  assert.equal(form.querySelector('[name="message"]')?.hasAttribute('required'), false, 'message should be optional');

  const website = form.querySelector('[name="website"]');
  assert.equal(website.getAttribute('type'), 'text');
  assert.equal(website.getAttribute('inputmode'), 'url');

  const submitBtn = form.querySelector('button[type="submit"]');
  assert.equal(textOf(submitBtn), CTA_LABEL);
  assert.ok(doc.querySelector('p#form-status[role="status"][hidden]'), '#form-status region missing');
});
