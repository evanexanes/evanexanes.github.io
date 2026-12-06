/*
Program name : work-data.test.mjs
Description  : Checks the Work copy data module: shapes, unique slugs, employer scope and copy hygiene.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-06

History
Date          Description                       Programmer name
2026-12-06    Initial Implementation            EPPE
2026-12-07    Squash for launch                 EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { workCopy } from '../../src/data/workCopy.js';
import { homeCopy } from '../../src/data/homeCopy.js';

/* Collects every string inside a value, however deeply nested. */
const strings = (value) =>
  typeof value === 'string'
    ? [value]
    : value && typeof value === 'object'
      ? Object.values(value).flatMap(strings)
      : [];

test('workCopy defines every section object with non-empty strings', () => {
  for (const key of ['meta', 'cta', 'hero', 'featured', 'client', 'websites', 'siteSeo', 'school', 'closing', 'footer']) {
    assert.equal(typeof workCopy[key], 'object', key);
    assert.ok(strings(workCopy[key]).length > 0, key);
  }
});

test('slugs are present and unique in every repeated array', () => {
  const arrays = {
    'hero.jumps': workCopy.hero.jumps,
    'featured.phones': workCopy.featured.phones,
    'featured.deltas': workCopy.featured.deltas,
    'client.workflow.steps': workCopy.client.workflow.steps,
    'client.workflow.facts': workCopy.client.workflow.facts,
    'websites.sites': workCopy.websites.sites,
    'school.projects': workCopy.school.projects,
    'footer.links': workCopy.footer.links,
  };

  for (const [name, list] of Object.entries(arrays)) {
    const slugs = list.map((item) => item.slug);
    assert.ok(slugs.every(Boolean), name);
    assert.equal(new Set(slugs).size, slugs.length, name);
  }
});

test('Work has 5 jumps, 4 practice sites, 2 school projects and unchanged footer labels', () => {
  assert.equal(workCopy.hero.jumps.length, 5);
  assert.equal(workCopy.websites.sites.length, 4);
  assert.equal(workCopy.school.projects.length, 2);
  assert.ok(workCopy.websites.sites.every((s) => s.tag === 'Practice project'));
  assert.deepEqual(
    workCopy.footer.links.map((l) => l.label),
    homeCopy.footer.links.map((l) => l.label),
  );
});

test('Work copy keeps employer name strictly in client card and avoids em/en dashes and phone numbers', () => {
  const outsideClient = strings({
    meta: workCopy.meta,
    cta: workCopy.cta,
    hero: workCopy.hero,
    featured: workCopy.featured,
    websites: workCopy.websites,
    siteSeo: workCopy.siteSeo,
    school: workCopy.school,
    closing: workCopy.closing,
    footer: workCopy.footer,
  });
  for (const s of outsideClient) {
    assert.doesNotMatch(s, /tecadvance/i, s);
  }

  const text = strings(workCopy).filter((s) => !/^(https?:|mailto:|assets\/|\.\/)/.test(s));
  for (const s of text) {
    assert.doesNotMatch(s, /[–—]/, s);
    assert.doesNotMatch(s, /\+?\d[\d\s-]{7,}/, s);
  }
});
