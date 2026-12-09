/*
Program name : islands.test.mjs
Description  : Checks that every client: directive in src/ is listed in the island manifest, and the reverse.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-06

History
Date          Description                       Programmer name
2026-12-06    Initial Implementation            EPPE
2026-12-07    Squash for launch                 EPPE
2026-12-10    Only Navbar island on site      EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ISLANDS, expectedIslands } from '../../src/site/islands.mjs';
import { SITEMAP_PAGES } from '../../src/site/pages.mjs';

/* Lists every .astro and .jsx file under a folder. */
function sourceFiles(dir) {
  const files = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...sourceFiles(path));
    else if (/\.(astro|jsx)$/.test(entry.name)) files.push(path);
  }
  return files;
}

/* Finds each "<Component ... client:directive" in src/ and returns "Component|directive" strings. */
function directivesInSource() {
  const found = new Set();
  for (const file of sourceFiles('src')) {
    const text = readFileSync(file, 'utf8');
    for (const match of text.matchAll(/<([A-Z]\w*)\b[^>]*?\bclient:(\w+)/g)) {
      found.add(`${match[1]}|${match[2]}`);
    }
  }
  return found;
}

test('every client: directive in src/ is in the manifest, and every manifest entry is used', () => {
  const inSource = [...directivesInSource()].sort();
  const inManifest = ISLANDS.map((island) => `${island.component}|${island.directive}`).sort();
  assert.deepEqual(inSource, inManifest);
});

test('every manifest entry gives a reason and lists only real pages', () => {
  for (const island of ISLANDS) {
    assert.ok(island.reason.length > 40, `${island.component}: reason too short`);
    for (const slug of island.pages) assert.ok(SITEMAP_PAGES.includes(slug), `${island.component}: unknown page ${slug}`);
  }
});

test('every page ships one island, the Navbar', () => {
  assert.deepEqual(ISLANDS.map((i) => i.component), ['Navbar']);
  for (const slug of SITEMAP_PAGES) assert.equal(expectedIslands(slug), 1, slug);
});
