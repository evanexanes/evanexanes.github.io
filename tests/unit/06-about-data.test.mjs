/*
Program name : 06-about-data.test.mjs
Description  : Checks About copy data and certificates data: shapes, unique slugs, PDFs and hygiene.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-06

History
Date          Description                       Programmer name
2026-12-06    Initial Implementation            EPPE
2026-12-07    Squash for launch                 EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { aboutCopy } from '../../src/data/aboutCopy.js';
import { certificateGroups, certificates } from '../../src/data/certificates.js';
import { homeCopy } from '../../src/data/homeCopy.js';

/* Collects every string inside a value, however deeply nested. */
const strings = (value) =>
  typeof value === 'string'
    ? [value]
    : value && typeof value === 'object'
      ? Object.values(value).flatMap(strings)
      : [];

test('aboutCopy defines every section object with non-empty strings', () => {
  for (const key of ['meta', 'cta', 'hero', 'how', 'glance', 'tools', 'edu', 'code', 'closing', 'footer']) {
    assert.equal(typeof aboutCopy[key], 'object', key);
    assert.ok(strings(aboutCopy[key]).length > 0, key);
  }
});

test('slugs are present and unique across About arrays and all 33 certificates', () => {
  const arrays = {
    'how.steps': aboutCopy.how.steps,
    'glance.rows': aboutCopy.glance.rows,
    'tools.groups': aboutCopy.tools.groups,
    'edu.schools': aboutCopy.edu.schools,
    'footer.links': aboutCopy.footer.links,
    certificateGroups,
    certificates,
  };

  for (const [name, list] of Object.entries(arrays)) {
    const slugs = list.map((item) => item.slug);
    assert.ok(slugs.every(Boolean), name);
    assert.equal(new Set(slugs).size, slugs.length, name);
  }

  assert.equal(certificates.length, 33);
  assert.equal(certificateGroups.length, 4);
  assert.equal(
    certificateGroups.reduce((sum, g) => sum + g.count, 0),
    33,
  );
  for (const cert of certificates) {
    assert.ok(cert.title && cert.issuer && cert.pdf, cert.slug);
    assert.ok(existsSync(join('public', cert.pdf)), `missing PDF: ${cert.pdf}`);
  }
});

test('About copy keeps employer name absent, footer unchanged and avoids dashes and phone numbers', () => {
  assert.deepEqual(
    aboutCopy.footer.links.map((l) => l.label),
    homeCopy.footer.links.map((l) => l.label),
  );

  for (const s of strings(aboutCopy)) {
    assert.doesNotMatch(s, /tecadvance/i, s);
  }

  const text = strings(aboutCopy).filter((s) => !/^(https?:|mailto:|assets\/|\.\/)/.test(s));
  for (const s of text) {
    assert.doesNotMatch(s, /[–—]/, s);
    assert.doesNotMatch(s, /\+?\d[\d\s-]{7,}/, s);
  }

  for (const s of strings(certificates)) {
    assert.doesNotMatch(s, /tecadvance/i, s);
    assert.doesNotMatch(s, /[–—]/, s);
  }
});
