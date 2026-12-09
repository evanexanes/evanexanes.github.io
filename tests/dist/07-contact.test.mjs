/*
Program name : 07-contact.test.mjs
Description  : Checks the built Contact page in dist against the deck, form, map and rules.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-06

History
Date          Description                       Programmer name
2026-12-06    Initial Implementation            EPPE
2026-12-07    Rename deck keys to lower case    EPPE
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

// Keys from 07-contact-deck.txt that are not static visible body text in dist/07-contact.html.
const EXCLUDED_DECK_KEYS = [
  ['contact.page.mode', 'page configuration metadata, not body text'],
  ['contact.page.role', 'page configuration metadata, not body text'],
  ['contact.page.traffic', 'page configuration metadata, not body text'],
  ['contact.page.awareness', 'page configuration metadata, not body text'],
  ['contact.page.register', 'page configuration metadata, not body text'],
  ['contact.page.language', 'HTML lang attribute on root element, not body text'],
  ['contact.meta.title', 'head title element, not body text'],
  ['contact.meta.description', 'head meta description attribute, not body text'],
  ['contact.cta.button', 'same label rendered via BookButton in header and call route card'],
  ['contact.call.visual', 'visual slot note, not rendered copy'],
  ['contact.form.nameplaceholder', 'input placeholder attribute, not element text'],
  ['contact.form.emailplaceholder', 'input placeholder attribute, not element text'],
  ['contact.form.errname', 'validation message kept in shared contact.js helper, native required used on form'],
  ['contact.form.erremail', 'validation message kept in shared contact.js helper, native required used on form'],
  ['contact.form.errmessage', 'validation message kept in shared contact.js helper, native required used on form'],
  ['contact.form.sending', 'button/status wording reserved for async send state'],
  ['contact.form.success', 'status message displayed by contact-form.js after successful send'],
  ['contact.form.error', 'status message displayed by contact-form.js after failed send'],
];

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

    if (key === 'contact.header.nav') {
      for (const item of value.split('; ').map((s) => s.trim())) {
        assert.ok(bodyText.includes(item), `missing nav item for ${key}: ${item}`);
      }
      continue;
    }

    assert.ok(bodyText.includes(value), `missing deck text for ${key}: ${value}`);
  }
});

test('the four Contact section ids exist in the approved order', () => {
  const doc = parse(read('07-contact.html'));
  const sectionIds = [...doc.querySelectorAll('main section[id]')].map((el) => el.getAttribute('id'));
  assert.deepEqual(sectionIds, ['hero', 'routes', 'direct', 'faq']);
});

test('exactly 1 booking link to cal.com (call route) and zero in footer', () => {
  const doc = parse(read('07-contact.html'));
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

test('header nav matches navLinks with no Contact link and footer matches agreed order', () => {
  const doc = parse(read('07-contact.html'));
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

test('Contact meta, FAQPage JSON-LD, plain-JS Web3Forms form and gated map match spec', () => {
  const deckMap = new Map(loadDeck());
  const html = read('07-contact.html');
  const doc = parse(html);

  assert.equal(cleanText(doc.querySelector('head title')), deckMap.get('contact.meta.title'));
  assert.equal(
    doc.querySelector('head meta[name="description"]')?.getAttribute('content'),
    deckMap.get('contact.meta.description'),
  );
  assert.equal(doc.documentElement.hasAttribute('data-page'), false);
  assert.equal(doc.querySelector('.pre-footer'), null, 'Contact has no PreFooter');

  const preloads = [...doc.querySelectorAll('head link[rel="preload"][as="font"]')].map((el) => el.getAttribute('href'));
  assert.deepEqual(preloads, ['/assets/fonts/schibsted-grotesk-latin.woff2']);

  const blocks = [...doc.querySelectorAll('script[type="application/ld+json"]')].map((s) => JSON.parse(s.textContent));
  assert.equal(blocks.length, 1);
  assert.equal(blocks[0]['@type'], 'FAQPage');
  assert.equal(blocks[0].mainEntity?.length, 3);

  assert.doesNotMatch(html, /tecadvance/i, 'employer name must not appear on Contact');
  assert.doesNotMatch(html, /taguig/i, 'street/city subdivision must stay out of Contact');
  assert.doesNotMatch(cleanText(doc.body), /[–—]/, 'body text must not contain em or en dashes');
  assert.equal(doc.querySelectorAll('astro-island').length, 1, 'only Navbar should ship as an interactive island');

  const form = doc.querySelector('form#contact-form');
  assert.ok(form, 'plain-JS #contact-form missing');
  assert.equal(form.getAttribute('action'), 'https://api.web3forms.com/submit');
  assert.equal((form.getAttribute('method') || '').toLowerCase(), 'post');
  assert.equal(form.hasAttribute('novalidate'), false, 'SSR form keeps native required validation for no-JS');
  assert.ok(form.querySelector('input[type="hidden"][name="access_key"]')?.getAttribute('value'));
  assert.equal(form.querySelector('input[type="hidden"][name="from_name"]')?.getAttribute('value'), 'Portfolio contact form');
  for (const name of ['name', 'email', 'message']) {
    assert.ok(form.querySelector(`[name="${name}"]`)?.hasAttribute('required'), `${name} should be required`);
  }
  assert.ok(doc.querySelector('p#form-status[role="status"][hidden]'), '#form-status region missing');

  assert.equal(doc.querySelectorAll('iframe').length, 0, 'Google Maps iframe must not load before button press');
  const mapFig = doc.querySelector('figure[data-map-src]');
  assert.ok(mapFig, 'map figure missing');
  assert.ok(mapFig.querySelector('button[data-map-load][hidden]'), 'map load button should start hidden until JS runs');
});
