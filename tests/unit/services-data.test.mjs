/*
Program name : services-data.test.mjs
Description  : Checks the Services copy data module: shapes, unique slugs and copy hygiene.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-06

History
Date          Description                       Programmer name
2026-12-06    Initial Implementation            EPPE
2026-12-07    Squash for launch                 EPPE
2026-12-10    Footer checks moved to shared     EPPE
2026-12-10    Redesign 2: rebuild Services      EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { servicesCopy } from '../../src/data/servicesCopy.js';

/* Collects every string inside a value, however deeply nested. */
const strings = (value) =>
  typeof value === 'string'
    ? [value]
    : value && typeof value === 'object'
      ? Object.values(value).flatMap(strings)
      : [];

test('servicesCopy defines every section object with non-empty strings', () => {
  for (const key of ['meta', 'hero', 'fix', 'rebuild', 'fit', 'faq']) {
    assert.equal(typeof servicesCopy[key], 'object', key);
    assert.ok(strings(servicesCopy[key]).length > 0, key);
  }
  for (const removed of ['cta', 'closing', 'scope', 'compare', 'how', 'safety', 'terms']) {
    assert.equal(servicesCopy[removed], undefined, `removed key remains: ${removed}`);
  }
});

test('slugs are present and unique in every repeated array', () => {
  const arrays = {
    'hero.benefits': servicesCopy.hero.benefits,
    'hero.stats': servicesCopy.hero.stats,
    'fix.outcomes': servicesCopy.fix.outcomes,
    'fix.steps': servicesCopy.fix.steps,
    'fix.safetyNodes': servicesCopy.fix.safetyNodes,
    'rebuild.columns': servicesCopy.rebuild.columns,
    'rebuild.rows': servicesCopy.rebuild.rows,
    'fit.excluded': servicesCopy.fit.excluded,
    'faq.items': servicesCopy.faq.items,
  };

  for (const [name, list] of Object.entries(arrays)) {
    const slugs = list.map((item) => item.slug);
    assert.ok(slugs.every(Boolean), name);
    assert.equal(new Set(slugs).size, slugs.length, name);
  }
});

test('Services has five FAQ items, five rebuild rows and six timeline steps', () => {
  assert.equal(servicesCopy.faq.items.length, 5);
  assert.equal(servicesCopy.rebuild.rows.length, 5);
  assert.equal(servicesCopy.fix.steps.length, 6);
});

test('Services copy has no em/en dashes, phone numbers, employer name or booking wording', () => {
  const text = strings(servicesCopy).filter((s) => !/^(https?:|mailto:|assets\/|\/)/.test(s));
  for (const s of text) {
    assert.doesNotMatch(s, /[–—]/, s);
    assert.doesNotMatch(s, /\+?\d[\d\s-]{7,}/, s);
    assert.doesNotMatch(s, /tecadvance/i, s);
    assert.doesNotMatch(s, /\bcall\b|\bcalls\b|\bbook\b|\bbooking\b|cal\.com/i, s);
  }
});
