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
*/

import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { contactCopy } from '../../src/data/contactCopy.js';
import { homeCopy } from '../../src/data/homeCopy.js';

/* Collects every string inside a value, however deeply nested. */
const strings = (value) =>
  typeof value === 'string'
    ? [value]
    : value && typeof value === 'object'
      ? Object.values(value).flatMap(strings)
      : [];

test('contactCopy defines every section object with non-empty strings', () => {
  for (const key of ['meta', 'cta', 'hero', 'call', 'form', 'direct', 'faq', 'footer']) {
    assert.equal(typeof contactCopy[key], 'object', key);
    assert.ok(strings(contactCopy[key]).length > 0, key);
  }
});

test('slugs are present and unique across Contact FAQ and footer arrays', () => {
  const arrays = {
    'faq.items': contactCopy.faq.items,
    'footer.links': contactCopy.footer.links,
  };

  for (const [name, list] of Object.entries(arrays)) {
    const slugs = list.map((item) => item.slug);
    assert.ok(slugs.every(Boolean), name);
    assert.equal(new Set(slugs).size, slugs.length, name);
  }
  assert.equal(contactCopy.faq.items.length, 3);
});

test('Contact form strings match the deck, location is city-level and footer links stay unchanged', () => {
  const deck = new Map(readFileSync('src/site/07-contact-deck.txt', 'utf8').split(/\r?\n/).filter(Boolean)
    .map((line) => [line.slice(0, line.indexOf(': ')), line.slice(line.indexOf(': ') + 2)]));
  for (const key of ['intro', 'button', 'success', 'error', 'errName', 'errEmail', 'errMessage', 'sending']) {
    assert.equal(contactCopy.form[key], deck.get(`contact.form.${key.toLowerCase()}`), key);
  }
  assert.equal(contactCopy.direct.location, 'Metro Manila, Philippines');
  assert.doesNotMatch(JSON.stringify(contactCopy), /taguig/i);
  assert.deepEqual(
    contactCopy.footer.links.map((l) => l.label),
    homeCopy.footer.links.map((l) => l.label),
  );
});

test('Contact copy avoids employer names, em/en dashes and phone numbers', () => {
  for (const s of strings(contactCopy)) {
    assert.doesNotMatch(s, /tecadvance/i, s);
  }

  const text = strings(contactCopy).filter((s) => !/^(https?:|mailto:|assets\/|\.\/)/.test(s));
  for (const s of text) {
    assert.doesNotMatch(s, /[–—]/, s);
    assert.doesNotMatch(s, /\+?\d[\d\s-]{7,}/, s);
  }
});
