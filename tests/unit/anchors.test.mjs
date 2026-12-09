/*
Program name : anchors.test.mjs
Description  : Unit tests for the fragment anchor gate across same-page and cross-page links.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { checkAnchors } from '../../scripts/gates/anchors.mjs';

/* Creates a temporary dist folder populated with the given file map. */
function makeDist(files) {
  const dir = mkdtempSync(join(tmpdir(), 'anchors-dist-'));
  for (const [rel, html] of Object.entries(files)) {
    mkdirSync(join(dir, rel, '..'), { recursive: true });
    writeFileSync(join(dir, rel), html);
  }
  return dir;
}

test('a fragment link to a missing id is reported', () => {
  const dir = makeDist({
    'index.html': '<main><a href="#gone">Gone</a><a href="/06-about.html#missing">Missing</a></main>',
    '06-about.html': '<main><section id="certificates"></section></main>',
  });
  try {
    assert.deepEqual(checkAnchors(dir), [
      { page: 'index.html', href: '#gone' },
      { page: 'index.html', href: '/06-about.html#missing' },
    ]);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('a fragment link to an existing id on another page passes', () => {
  const dir = makeDist({
    'index.html': '<main id="main"><section id="faq"></section><a href="/06-about.html#certificates">Certs</a><a href="/work.html#own-sites">Sites</a><a href="#main">Main</a><a href="/#faq">FAQ</a><a href="#">Empty</a><a href="#top">Top</a></main>',
    '06-about.html': '<main><section id="certificates"></section><a href="/#faq">Home FAQ</a></main>',
    'work.html': '<main><section id="own-sites"></section></main>',
  });
  try {
    assert.deepEqual(checkAnchors(dir), []);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('external and mailto links are skipped', () => {
  const dir = makeDist({
    'index.html': '<main><a href="https://example.org/page#section">Ext</a><a href="mailto:exanesevan@gmail.com#tag">Mail</a><a href="tel:+1234567#1">Tel</a></main>',
  });
  try {
    assert.deepEqual(checkAnchors(dir), []);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
