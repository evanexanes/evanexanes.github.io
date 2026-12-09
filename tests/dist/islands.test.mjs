/*
Program name : islands.test.mjs
Description  : Checks each built page ships exactly the islands the manifest lists for it, no more.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-06

History
Date          Description                       Programmer name
2026-12-06    Initial Implementation            EPPE
2026-12-07    Squash for launch                 EPPE
2026-12-10    Update page count to 19         EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SITEMAP_PAGES } from '../../src/site/pages.mjs';
import { ISLANDS, expectedIslands } from '../../src/site/islands.mjs';
import { parse } from '../../scripts/gates/lib.mjs';

/* Reads a built HTML file from dist. */
const read = (name) => readFileSync(new URL(`../../dist/${name}`, import.meta.url), 'utf8');

/* Returns the sorted "Component|directive" list of the islands a built page ships. */
function shipped(slug) {
  const doc = parse(read(`${slug}.html`));
  return [...doc.querySelectorAll('astro-island')]
    .map((island) => {
      const name = JSON.parse(island.getAttribute('opts')).name;
      return `${name}|${island.getAttribute('client')}`;
    })
    .sort();
}

test('each of the 19 pages ships exactly the islands the manifest lists for it', () => {
  assert.equal(SITEMAP_PAGES.length, 19);
  for (const slug of SITEMAP_PAGES) {
    const wanted = ISLANDS.filter((island) => island.pages.includes(slug))
      .map((island) => `${island.component}|${island.directive}`)
      .sort();
    assert.deepEqual(shipped(slug), wanted, slug);
    assert.equal(shipped(slug).length, expectedIslands(slug), slug);
  }
});
