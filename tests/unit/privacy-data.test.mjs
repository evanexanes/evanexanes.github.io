/*
Program name : privacy-data.test.mjs
Description  : Checks Privacy copy data: shapes, unique slugs, 6 paragraphs and copy hygiene.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-06

History
Date          Description                       Programmer name
2026-12-06    Initial Implementation            EPPE
2026-12-07    Squash for launch                 EPPE
2026-12-10    Footer checks moved to shared     EPPE
2026-12-10    Redesign 2: drop Cal.com and map  EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { privacyCopy } from '../../src/data/privacyCopy.js';

/* Collects every string inside a value, however deeply nested. */
const strings = (value) =>
  typeof value === 'string'
    ? [value]
    : value && typeof value === 'object'
      ? Object.values(value).flatMap(strings)
      : [];

test('privacyCopy defines metadata, hero and 6 unique paragraphs naming Web3Forms', () => {
  assert.equal(typeof privacyCopy.meta, 'object');
  assert.equal(typeof privacyCopy.hero, 'object');
  assert.equal(privacyCopy.paragraphs.length, 6);

  const slugs = privacyCopy.paragraphs.map((p) => p.slug);
  assert.ok(slugs.every(Boolean));
  assert.equal(new Set(slugs).size, 6);

  const joined = strings(privacyCopy.paragraphs).join(' ');
  assert.ok(joined.includes('Web3Forms'), 'Privacy must name Web3Forms');
  assert.ok(joined.includes('GitHub Pages'), 'Privacy must name GitHub Pages');
});

test('Privacy copy avoids employer names, em/en dashes, phone numbers, Cal.com and map wording', () => {
  const text = strings(privacyCopy).filter((s) => !/^(https?:|mailto:|assets\/|\/)/.test(s));
  for (const s of text) {
    assert.doesNotMatch(s, /tecadvance/i, s);
    assert.doesNotMatch(s, /[–—]/, s);
    assert.doesNotMatch(s, /\+?\d[\d\s-]{7,}/, s);
    assert.doesNotMatch(s, /\bcall\b|\bcalls\b|\bbook\b|\bbooking\b|cal\.com|\bmap\b/i, s);
  }
});
