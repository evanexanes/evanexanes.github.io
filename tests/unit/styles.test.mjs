/*
Program name : styles.test.mjs
Description  : Unit tests for Direction 2 tokens, self-hosted fonts and CSS hygiene.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-28

History
Date          Description                       Programmer name
2026-11-28    Initial Implementation            EPPE
2026-11-28    Assert unlayered .container     EPPE
2026-12-05    Pin Tailwind source globs         EPPE
2026-12-06    Stop reading ported.css           EPPE
2026-12-07    Squash for launch                 EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

/* Reads a stylesheet from src/styles. */
const readCss = (name) => readFileSync(`src/styles/${name}`, 'utf8');

test('global.css limits Tailwind scan to src and pins unlayered .container to --maxw', () => {
  const css = readCss('global.css');
  assert.match(css, /@import\s+"tailwindcss"\s+source\(none\)\s*;/);
  assert.match(css, /@source\s+"\.\.\/\*\*\/\*\.\{astro,jsx,js\}"\s*;/);
  assert.match(css, /\.container\s*\{[\s\S]*?max-width:\s*var\(--maxw\)\s*;/);
  assert.doesNotMatch(css, /@layer\s+components\s*\{[\s\S]*?\.container\s*\{/);
});

test('no stylesheet loads remote fonts or uses forbidden typefaces or colours', () => {
  for (const name of ['global.css', 'tokens.css', 'conversion.css']) {
    const css = readCss(name);
    assert.doesNotMatch(css, /fonts\.googleapis\.com|fonts\.gstatic\.com/i, name);
    assert.doesNotMatch(css, /Fraunces|Public Sans|Space Grotesk|#b8422e/i, name);
  }
});

test('tokens.css self-hosts every font file and public/assets/social-preview.png exists', () => {
  assert.ok(existsSync('public/assets/social-preview.png'));
  assert.ok(statSync('public/assets/social-preview.png').size > 10000);
  const tokens = readCss('tokens.css');
  const fontUrls = [...tokens.matchAll(/url\(['"]?(\/assets\/fonts\/[^'")]+)['"]?\)/g)].map((m) => m[1]);
  assert.ok(fontUrls.length >= 2);
  for (const url of fontUrls) {
    const filePath = join('public', url);
    assert.ok(existsSync(filePath), `missing font ${filePath}`);
    assert.ok(statSync(filePath).size > 5000, `empty font ${filePath}`);
  }
});
