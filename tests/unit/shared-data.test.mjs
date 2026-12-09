/*
Program name : shared-data.test.mjs
Description  : Checks siteCopy against the approved shared deck, the proof figures and the link rules.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Pin footer links without home   EPPE
2026-12-10    Include Blog link in navLinks   EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { siteCopy } from '../../src/data/siteCopy.js';
import { navLinks } from '../../src/data/navLinks.js';
import { certificates } from '../../src/data/certificates.js';
import { projects } from '../../src/data/projects.js';
import { CTA_LABEL, CTA_HREF } from '../../src/site/agreed.mjs';

/* Parses src/site/shared-deck.txt into a Map of key to value. */
const deck = new Map(
  readFileSync('src/site/shared-deck.txt', 'utf8')
    .split(/\r?\n/)
    .filter(Boolean)
    .map((line) => {
      const idx = line.indexOf(': ');
      assert.ok(idx > 0, `invalid deck line: ${line}`);
      return [line.slice(0, idx), line.slice(idx + 2)];
    }),
);

/* Splits a deck link line "Label | href" into its two parts. */
const linkOf = (key) => {
  const [label, href] = deck.get(key).split(' | ');
  return { label, href };
};

test('every shared deck value equals siteCopy', () => {
  const expected = new Map([
    ['shared.skip', siteCopy.skip],
    ['shared.logo', siteCopy.logo],
    ['shared.theme.dark', siteCopy.theme.dark],
    ['shared.theme.light', siteCopy.theme.light],
    ['shared.menu.open', siteCopy.menu.open],
    ['shared.menu.close', siteCopy.menu.close],
    ['shared.menu.closeshort', siteCopy.menu.closeShort],
    ['shared.cta.label', siteCopy.cta.label],
    ['shared.cta.href', siteCopy.cta.href],
    ['shared.cta.promise', siteCopy.cta.promise],
    ['shared.finalcta.role', siteCopy.finalCta.role],
    ['shared.finalcta.h2', siteCopy.finalCta.h2],
    ['shared.finalcta.body', siteCopy.finalCta.body],
    ['shared.footer.line', siteCopy.footer.line],
    ['shared.footer.copyright', siteCopy.footer.copyright],
  ]);
  for (const f of siteCopy.figures) {
    for (const field of ['value', 'label', 'meaning', 'href']) {
      expected.set(`shared.figure.${f.slug}.${field}`, f[field]);
    }
  }
  siteCopy.footer.links.forEach((l, i) => {
    expected.set(`shared.footer.link${i + 1}`, `${l.label} | ${l.href}`);
  });
  for (const [key, value] of expected) assert.equal(String(value), deck.get(key), key);
  assert.deepEqual([...expected.keys()].sort(), [...deck.keys()].sort(), 'no deck key without a siteCopy value');
});

test('the CTA label and address come from the agreed file', () => {
  assert.equal(CTA_LABEL, 'Request a free site check');
  assert.equal(CTA_HREF, '/07-contact.html');
  assert.equal(siteCopy.cta.label, CTA_LABEL);
  assert.equal(siteCopy.cta.href, CTA_HREF);
});

test('the figures are 33, 5 and 4 and match the data', () => {
  assert.equal(certificates.length, 33);
  assert.equal(projects.filter((p) => p.category === 'school').length, 4);
  assert.equal(projects.filter((p) => p.category === 'client').length, 1);
  assert.equal(projects.length - 5, 5);
  assert.deepEqual(
    siteCopy.figures.map((f) => [f.slug, f.value]),
    [['certificates', '33'], ['sites', '5'], ['school', '4']],
  );
});

test('site-wide links are root-absolute or external', () => {
  const hrefs = [
    ...navLinks.map((l) => l.href),
    siteCopy.cta.href,
    ...siteCopy.footer.links.map((l) => l.href),
    ...siteCopy.figures.map((f) => f.href),
  ];
  for (const href of hrefs) assert.match(href, /^(\/|mailto:|https:\/\/)/, href);
});

test('navLinks run Home, Services, Work, Blog, Sample Fix, About', () => {
  assert.deepEqual(navLinks.map((l) => [l.slug, l.label, l.href]), [
    ['home', 'Home', '/'],
    ['services', 'Services', '/services.html'],
    ['work', 'Work', '/work.html'],
    ['blog', 'Blog', '/blog.html'],
    ['sample-fix', 'Sample Fix', '/sample-fix.html'],
    ['about', 'About', '/06-about.html'],
  ]);
});

test('the footer holds email, LinkedIn, GitHub and Privacy only', () => {
  assert.deepEqual(
    siteCopy.footer.links.map((l) => [l.slug, l.href]),
    [
      ['email', 'mailto:exanesevan@gmail.com'],
      ['linkedin', 'https://www.linkedin.com/in/evan-prens-exanes-409434378/'],
      ['github', 'https://github.com/evanexanes'],
      ['privacy', '/privacy.html'],
    ],
  );
  assert.equal(linkOf('shared.footer.link4').href, '/privacy.html');
});

test('shared copy has no em or en dash', () => {
  assert.doesNotMatch(JSON.stringify(siteCopy), /[–—]/);
});
