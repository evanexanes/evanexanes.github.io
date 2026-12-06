/*
Program name : privacy-data.test.mjs
Description  : Checks Privacy copy data: shapes, unique slugs, 8 paragraphs and copy hygiene.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-06

History
Date          Description                       Programmer name
2026-12-06    Initial Implementation            EPPE
2026-12-07    Squash for launch                 EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { privacyCopy } from '../../src/data/privacyCopy.js';
import { homeCopy } from '../../src/data/homeCopy.js';

/* Collects every string inside a value, however deeply nested. */
const strings = (value) =>
  typeof value === 'string'
    ? [value]
    : value && typeof value === 'object'
      ? Object.values(value).flatMap(strings)
      : [];

test('privacyCopy defines metadata, hero, 8 unique paragraphs and unchanged footer', () => {
  assert.equal(typeof privacyCopy.meta, 'object');
  assert.equal(typeof privacyCopy.hero, 'object');
  assert.equal(privacyCopy.paragraphs.length, 8);

  const slugs = privacyCopy.paragraphs.map((p) => p.slug);
  assert.ok(slugs.every(Boolean));
  assert.equal(new Set(slugs).size, 8);

  assert.deepEqual(
    privacyCopy.footer.links.map((l) => l.label),
    homeCopy.footer.links.map((l) => l.label),
  );
});

test('Privacy copy avoids employer names, em/en dashes and phone numbers', () => {
  for (const s of strings(privacyCopy)) {
    assert.doesNotMatch(s, /tecadvance/i, s);
  }

  const text = strings(privacyCopy).filter((s) => !/^(https?:|mailto:|assets\/|\.\/)/.test(s));
  for (const s of text) {
    assert.doesNotMatch(s, /[–—]/, s);
    assert.doesNotMatch(s, /\+?\d[\d\s-]{7,}/, s);
  }
});
