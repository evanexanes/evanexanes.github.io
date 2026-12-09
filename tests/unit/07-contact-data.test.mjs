/*
Program name : 07-contact-data.test.mjs
Description  : Checks Contact copy data: shapes, unique slugs, employer scope and copy hygiene.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-06

History
Date          Description                       Programmer name
2026-12-06    Initial Implementation            EPPE
2026-12-06    Check form words against deck     EPPE
2026-12-07    Rename deck keys to lower case    EPPE
2026-12-10    Footer checks moved to shared     EPPE
2026-12-10    Redesign 2: rebuild Contact       EPPE
*/

import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { contactCopy } from '../../src/data/contactCopy.js';

/* Collects every string inside a value, however deeply nested. */
const strings = (value) =>
  typeof value === 'string'
    ? [value]
    : value && typeof value === 'object'
      ? Object.values(value).flatMap(strings)
      : [];

test('contactCopy defines every section object with non-empty strings', () => {
  for (const key of ['meta', 'hero', 'form', 'direct', 'faq']) {
    assert.equal(typeof contactCopy[key], 'object', key);
    assert.ok(strings(contactCopy[key]).length > 0, key);
  }
  for (const removed of ['cta', 'call']) {
    assert.equal(contactCopy[removed], undefined, `removed key remains: ${removed}`);
  }
  assert.equal(contactCopy.direct.map, undefined, 'map must be removed from direct');
});

test('slugs are present and unique across Contact FAQ and count equals 4', () => {
  const slugs = contactCopy.faq.items.map((item) => item.slug);
  assert.ok(slugs.every(Boolean));
  assert.equal(new Set(slugs).size, slugs.length);
  assert.equal(contactCopy.faq.items.length, 4);
});

test('Contact form strings match the deck and location stays city-level', () => {
  const deck = new Map(readFileSync('src/site/07-contact-deck.txt', 'utf8').split(/\r?\n/).filter(Boolean)
    .map((line) => [line.slice(0, line.indexOf(': ')), line.slice(line.indexOf(': ') + 2)]));
  for (const key of ['intro', 'button', 'sending', 'success', 'error', 'errName', 'errEmail', 'errWebsite']) {
    assert.equal(contactCopy.form[key], deck.get(`contact.form.${key.toLowerCase()}`), key);
  }
  assert.equal(contactCopy.direct.location, 'Metro Manila, Philippines');
  assert.doesNotMatch(JSON.stringify(contactCopy), /taguig/i);
});

test('Contact copy avoids employer names, em/en dashes, phone numbers and booking wording', () => {
  const text = strings(contactCopy).filter((s) => !/^(https?:|mailto:|assets\/|\/)/.test(s));
  for (const s of text) {
    assert.doesNotMatch(s, /tecadvance/i, s);
    assert.doesNotMatch(s, /[–—]/, s);
    assert.doesNotMatch(s, /\+?\d[\d\s-]{7,}/, s);
    assert.doesNotMatch(s, /\bcall\b|\bcalls\b|\bbook\b|\bbooking\b|cal\.com/i, s);
  }
});
