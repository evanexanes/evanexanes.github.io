/*
Program name : services-data.test.mjs
Description  : Checks the Services copy data module: shapes, unique slugs and copy hygiene.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-06

History
Date          Description                       Programmer name
2026-12-06    Initial Implementation            EPPE
2026-12-07    Squash for launch                 EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { servicesCopy } from '../../src/data/servicesCopy.js';
import { homeCopy } from '../../src/data/homeCopy.js';

/* Collects every string inside a value, however deeply nested. */
const strings = (value) =>
  typeof value === 'string'
    ? [value]
    : value && typeof value === 'object'
      ? Object.values(value).flatMap(strings)
      : [];

test('servicesCopy defines every section object with non-empty strings', () => {
  for (const key of ['meta', 'cta', 'hero', 'scope', 'compare', 'how', 'safety', 'terms', 'faq', 'closing', 'footer']) {
    assert.equal(typeof servicesCopy[key], 'object', key);
    assert.ok(strings(servicesCopy[key]).length > 0, key);
  }
});

test('slugs are present and unique in every repeated array', () => {
  const arrays = {
    'hero.benefits': servicesCopy.hero.benefits,
    'hero.stats': servicesCopy.hero.stats,
    'scope.included': servicesCopy.scope.included,
    'scope.excluded': servicesCopy.scope.excluded,
    'compare.columns': servicesCopy.compare.columns,
    'compare.rows': servicesCopy.compare.rows,
    'how.steps': servicesCopy.how.steps,
    'safety.nodes': servicesCopy.safety.nodes,
    'terms.splits': servicesCopy.terms.splits,
    'faq.items': servicesCopy.faq.items,
    'closing.bullets': servicesCopy.closing.bullets,
    'footer.links': servicesCopy.footer.links,
  };

  for (const [name, list] of Object.entries(arrays)) {
    const slugs = list.map((item) => item.slug);
    assert.ok(slugs.every(Boolean), name);
    assert.equal(new Set(slugs).size, slugs.length, name);
  }
});

test('Services has six FAQ items, five compare rows, six timeline steps and unchanged footer labels', () => {
  assert.equal(servicesCopy.faq.items.length, 6);
  assert.equal(servicesCopy.compare.rows.length, 5);
  assert.equal(servicesCopy.how.steps.length, 6);
  assert.deepEqual(
    servicesCopy.footer.links.map((l) => l.label),
    homeCopy.footer.links.map((l) => l.label),
  );
});

test('Services copy has no em/en dashes, no phone numbers and no employer name', () => {
  const text = strings(servicesCopy).filter((s) => !/^(https?:|mailto:|assets\/|\.\/)/.test(s));
  for (const s of text) {
    assert.doesNotMatch(s, /[–—]/, s);
    assert.doesNotMatch(s, /\+?\d[\d\s-]{7,}/, s);
    assert.doesNotMatch(s, /tecadvance/i, s);
  }
});
