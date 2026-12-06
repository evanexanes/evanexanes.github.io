/*
Program name : sample-fix-data.test.mjs
Description  : Checks the Sample Fix copy data module: shapes, unique slugs and copy hygiene.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-06

History
Date          Description                       Programmer name
2026-12-06    Initial Implementation            EPPE
2026-12-07    Squash for launch                 EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sampleFixCopy } from '../../src/data/sampleFixCopy.js';
import { homeCopy } from '../../src/data/homeCopy.js';

/* Collects every string inside a value, however deeply nested. */
const strings = (value) =>
  typeof value === 'string'
    ? [value]
    : value && typeof value === 'object'
      ? Object.values(value).flatMap(strings)
      : [];

test('sampleFixCopy defines every section object with non-empty strings', () => {
  for (const key of ['meta', 'cta', 'hero', 'toc', 'summary', 'speed', 'phone', 'search', 'next', 'closing', 'footer']) {
    assert.equal(typeof sampleFixCopy[key], 'object', key);
    assert.ok(strings(sampleFixCopy[key]).length > 0, key);
  }
});

test('slugs are present and unique in every repeated array', () => {
  const arrays = {
    'hero.facts': sampleFixCopy.hero.facts,
    'toc.items': sampleFixCopy.toc.items,
    'summary.stats': sampleFixCopy.summary.stats,
    'summary.reportLinks': sampleFixCopy.summary.reportLinks,
    'speed.shots': sampleFixCopy.speed.shots,
    'speed.phoneRows': sampleFixCopy.speed.phoneRows,
    'speed.desktopRows': sampleFixCopy.speed.desktopRows,
    'speed.changes': sampleFixCopy.speed.changes,
    'phone.shots': sampleFixCopy.phone.shots,
    'phone.rows': sampleFixCopy.phone.rows,
    'search.facts': sampleFixCopy.search.facts,
    'search.titles': sampleFixCopy.search.titles,
    'next.priorities': sampleFixCopy.next.priorities,
    'next.excluded': sampleFixCopy.next.excluded,
    'closing.bullets': sampleFixCopy.closing.bullets,
    'footer.links': sampleFixCopy.footer.links,
  };

  for (const [name, list] of Object.entries(arrays)) {
    const slugs = list.map((item) => item.slug);
    assert.ok(slugs.every(Boolean), name);
    assert.equal(new Set(slugs).size, slugs.length, name);
  }
});

test('Sample Fix has 3 summary stats, 8 phone rows, 5 desktop rows, 6 contact rows, 7 titles and 5 priorities', () => {
  assert.equal(sampleFixCopy.summary.stats.length, 3);
  assert.equal(sampleFixCopy.speed.phoneRows.length, 8);
  assert.equal(sampleFixCopy.speed.desktopRows.length, 5);
  assert.equal(sampleFixCopy.phone.rows.length, 6);
  assert.equal(sampleFixCopy.search.facts.length, 5);
  assert.equal(sampleFixCopy.search.titles.length, 7);
  assert.equal(sampleFixCopy.next.priorities.length, 5);
  assert.deepEqual(
    sampleFixCopy.footer.links.map((l) => l.label),
    homeCopy.footer.links.map((l) => l.label),
  );
});

test('Sample Fix copy has no em/en dashes, no phone numbers and no employer name', () => {
  const text = strings(sampleFixCopy).filter((s) => !/^(https?:|mailto:|assets\/|\.\/)/.test(s));
  for (const s of text) {
    assert.doesNotMatch(s, /[–—]/, s);
    assert.doesNotMatch(s, /\+?\d[\d\s-]{7,}/, s);
    assert.doesNotMatch(s, /tecadvance/i, s);
  }
});
