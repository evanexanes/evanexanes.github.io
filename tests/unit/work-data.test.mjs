/*
Program name : work-data.test.mjs
Description  : Checks the Work copy data module: shapes, unique slugs, counts, employer scope and copy hygiene.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-06

History
Date          Description                       Programmer name
2026-12-06    Initial Implementation            EPPE
2026-12-07    Squash for launch                 EPPE
2026-12-10    Footer checks moved to shared     EPPE
2026-12-10    Redesign 2: rebuild Work          EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { workCopy } from '../../src/data/workCopy.js';
import { projects } from '../../src/data/projects.js';

/* Collects every string inside a value, however deeply nested. */
const strings = (value) =>
  typeof value === 'string'
    ? [value]
    : value && typeof value === 'object'
      ? Object.values(value).flatMap(strings)
      : [];

test('workCopy defines every section object with non-empty strings', () => {
  for (const key of ['meta', 'hero', 'featured', 'client', 'own', 'school', 'faq']) {
    assert.equal(typeof workCopy[key], 'object', key);
    assert.ok(strings(workCopy[key]).length > 0, key);
  }
  for (const removed of ['cta', 'closing', 'websites', 'siteSeo']) {
    assert.equal(workCopy[removed], undefined, `removed key remains: ${removed}`);
  }
});

test('slugs are present and unique in every repeated array', () => {
  const arrays = {
    'hero.jumps': workCopy.hero.jumps,
    'featured.phones': workCopy.featured.phones,
    'featured.deltas': workCopy.featured.deltas,
    'client.workflow.steps': workCopy.client.workflow.steps,
    'client.workflow.facts': workCopy.client.workflow.facts,
    'own.sites': workCopy.own.sites,
    'school.projects': workCopy.school.projects,
    'faq.items': workCopy.faq.items,
  };

  for (const [name, list] of Object.entries(arrays)) {
    const slugs = list.map((item) => item.slug);
    assert.ok(slugs.every(Boolean), name);
    assert.equal(new Set(slugs).size, slugs.length, name);
  }
});

test('Work has 3 jumps, 5 own sites, 4 school projects matching projects.js and 4 FAQs', () => {
  assert.equal(workCopy.hero.jumps.length, 3);
  assert.equal(workCopy.own.sites.length, 5);
  assert.equal(workCopy.school.projects.length, 4);
  assert.equal(workCopy.faq.items.length, 4);

  const a4 = projects.find((p) => p.slug === 'a4-portfolio-bootstrap');
  const a3 = projects.find((p) => p.slug === 'a3-term-by-term-blog');
  assert.equal(workCopy.school.projects[2].href, a4.repo);
  assert.equal(workCopy.school.projects[3].href, a3.href);
});

test('Work copy keeps employer name strictly in client card and avoids dashes, numbers and booking wording', () => {
  const outsideClient = strings({
    meta: workCopy.meta,
    hero: workCopy.hero,
    featured: workCopy.featured,
    own: workCopy.own,
    school: workCopy.school,
    faq: workCopy.faq,
  });
  for (const s of outsideClient) {
    assert.doesNotMatch(s, /tecadvance/i, s);
  }

  const text = strings(workCopy).filter((s) => !/^(https?:|mailto:|assets\/|\/|#)/.test(s));
  for (const s of text) {
    assert.doesNotMatch(s, /[–—]/, s);
    assert.doesNotMatch(s, /\+?\d[\d\s-]{7,}/, s);
    assert.doesNotMatch(s, /\bcall\b|\bcalls\b|\bbook\b|\bbooking\b|cal\.com/i, s);
  }
});
