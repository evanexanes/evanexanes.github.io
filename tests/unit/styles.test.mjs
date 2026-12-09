/*
Program name : styles.test.mjs
Description  : Unit tests for the redesign-2 tokens, self-hosted fonts and CSS hygiene.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-28

History
Date          Description                       Programmer name
2026-11-28    Initial Implementation            EPPE
2026-11-28    Assert unlayered .container     EPPE
2026-12-05    Pin Tailwind source globs         EPPE
2026-12-06    Stop reading ported.css           EPPE
2026-12-07    Squash for launch                 EPPE
2026-12-10    Test redesign-2 tokens and fonts  EPPE
2026-12-10    Rust marks only where you are     EPPE
2026-12-10    Drop deleted conversion.css       EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

/* Reads a stylesheet from src/styles. */
const readCss = (name) => readFileSync(`src/styles/${name}`, 'utf8');

/* Lists every source file under a folder, recursively. */
const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
  const path = join(dir, entry.name);
  if (entry.isDirectory()) return walk(path);
  return /\.(astro|jsx|js|mjs|css)$/.test(entry.name) ? [path] : [];
});

/* Every source file under src/ with its text. */
const SOURCES = walk('src').map((path) => ({ path, text: readFileSync(path, 'utf8') }));

/* Lines in src/ matching a pattern, as "file:line: text" strings. */
const hits = (pattern) => SOURCES.flatMap(({ path, text }) => text.split('\n')
  .map((line, i) => (pattern.test(line) ? `${path}:${i + 1}: ${line.trim()}` : null))
  .filter(Boolean));

/* Redesign-2 token table, pinned 2026-12-10: CSS name -> [light, dark]. */
const TOKENS = {
  bg: ['#F3F5F8', '#0F1520'],
  surface: ['#FFFFFF', '#172030'],
  ink: ['#16202E', '#E8EDF4'],
  muted: ['#4A5566', '#A9B4C4'],
  denim: ['#2F5185', '#8FABD4'],
  'denim-hover': ['#243F68', '#A9C0E0'],
  'on-denim': ['#FFFFFF', '#0F1520'],
  rust: ['#A8432A', '#E0906B'],
  line: ['#D5DBE5', '#2A3547'],
  'field-border': ['#7B8698', '#6B7A91'],
  danger: ['#B42335', '#FF8A94'],
  success: ['#1F6B3F', '#7FCF9C'],
};

/* The twelve Tailwind colour names later tasks may use. */
const THEME_COLOURS = ['page', 'surface', 'ink', 'muted', 'denim', 'denim-hover', 'on-denim', 'rust', 'line', 'field-border', 'danger', 'success'];

/* Returns the declarations of the first block whose selector matches. */
const block = (css, selector) => {
  const match = css.match(new RegExp(`${selector}\\s*\\{([^}]*)\\}`));
  return match ? match[1] : '';
};

/* Reads one custom property's value from a declaration block. */
const prop = (decls, name) => decls.match(new RegExp(`--${name}\\s*:\\s*([^;]+);`))?.[1].trim();

/* Removes every balanced block opened by a pattern, so what remains sits outside it. */
const stripBlocks = (css, opener) => {
  let out = css;
  for (let m = out.match(opener); m; m = out.match(opener)) {
    let depth = 0;
    let end = m.index + m[0].length - 1;
    for (; end < out.length; end += 1) {
      if (out[end] === '{') depth += 1;
      if (out[end] === '}') { depth -= 1; if (depth === 0) break; }
    }
    out = out.slice(0, m.index) + out.slice(end + 1);
  }
  return out;
};

test('global.css limits Tailwind scan to src and pins unlayered .container to --maxw', () => {
  const css = readCss('global.css');
  assert.match(css, /@import\s+"tailwindcss"\s+source\(none\)\s*;/);
  assert.match(css, /@source\s+"\.\.\/\*\*\/\*\.\{astro,jsx,js\}"\s*;/);
  assert.match(css, /\.container\s*\{[\s\S]*?max-width:\s*var\(--maxw\)\s*;/);
  assert.doesNotMatch(css, /@layer\s+components\s*\{[\s\S]*?\.container\s*\{/);
});

test('no stylesheet loads remote fonts or uses forbidden typefaces or colours', () => {
  for (const name of ['global.css', 'tokens.css']) {
    const css = readCss(name);
    assert.doesNotMatch(css, /fonts\.googleapis\.com|fonts\.gstatic\.com/i, name);
    assert.doesNotMatch(css, /Fraunces|Public Sans|Space Grotesk|#b8422e/i, name);
  }
});

test('tokens.css self-hosts exactly the two redesign-2 font files and public/assets/social-preview.png exists', () => {
  assert.ok(existsSync('public/assets/social-preview.png'));
  assert.ok(statSync('public/assets/social-preview.png').size > 10000);
  const tokens = readCss('tokens.css');
  const fontUrls = [...tokens.matchAll(/url\(['"]?(\/assets\/fonts\/[^'")]+)['"]?\)/g)].map((m) => m[1]);
  assert.deepEqual([...new Set(fontUrls)].sort(), [
    '/assets/fonts/ibm-plex-sans-latin.woff2',
    '/assets/fonts/schibsted-grotesk-latin.woff2',
  ]);
  for (const url of fontUrls) {
    const filePath = join('public', url);
    assert.ok(existsSync(filePath), `missing font ${filePath}`);
    assert.ok(statSync(filePath).size > 5000, `empty font ${filePath}`);
  }
});

test('tokens.css defines the redesign-2 palette in both themes', () => {
  const tokens = readCss('tokens.css');
  const light = block(tokens, ':root');
  const dark = block(tokens, 'html\\[data-theme="dark"\\]');
  for (const [name, [lightHex, darkHex]] of Object.entries(TOKENS)) {
    assert.equal(prop(light, name)?.toUpperCase(), lightHex, `light --${name}`);
    assert.equal(prop(dark, name)?.toUpperCase(), darkHex, `dark --${name}`);
  }
});

test('@theme exposes exactly the twelve redesign-2 colours', () => {
  const theme = block(readCss('tokens.css'), '@theme');
  assert.match(theme, /--color-\*\s*:\s*initial\s*;/, 'the default palette is switched off');
  const names = [...theme.matchAll(/--color-([a-z-]+)\s*:/g)].map((m) => m[1]);
  assert.deepEqual([...names].sort(), [...THEME_COLOURS].sort());
});

test('no stylesheet or component uses a retired font, colour or utility', () => {
  assert.deepEqual(hits(/Newsreader|DM Sans|\bInter\b|Outfit|Fraunces|Public Sans/), [], 'retired font');
  assert.deepEqual(hits(/#14532D|#F7F5F2|#B8422E/i), [], 'retired colour');
  assert.deepEqual(hits(/gradient\(/), [], 'gradient');
  assert.deepEqual(hits(/\b(bg|text|border|outline|decoration|ring)-(bone|panel|rule|heading|card|slate|clay|paper|denim-brand|denim-dark|action[a-z-]*|footer-solid|brand-solid|on-brand[a-z-]*|btn-ink|header-bg)\b/), [], 'retired utility');
});

test('no Tailwind default palette in use', () => {
  assert.deepEqual(hits(/\b(bg|text|border|outline|ring|fill|stroke)-(white|black|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)(-\d+)?\b/), []);
});

test('every var() resolves', () => {
  const defined = new Set(['tokens.css', 'global.css']
    .flatMap((name) => [...readCss(name).matchAll(/(--[a-z0-9-]+)\s*:/g)].map((m) => m[1])));
  const missing = SOURCES.flatMap(({ path, text }) => [...text.matchAll(/var\((--[a-z0-9-]+)/g)]
    .map((m) => m[1]).filter((name) => !defined.has(name)).map((name) => `${path}: ${name}`));
  assert.deepEqual([...new Set(missing)], []);
});

test('smooth scrolling only without reduced motion', () => {
  for (const { path, text } of SOURCES) {
    const outside = stripBlocks(text, /@media\s*\(\s*prefers-reduced-motion\s*:\s*no-preference\s*\)\s*\{/);
    assert.doesNotMatch(outside, /scroll-behavior\s*:\s*smooth/, path);
    assert.doesNotMatch(outside, /(^|[\s"'])scroll-smooth\b/, path);
  }
});

test('rust marks only where you are', () => {
  /* A rust use is allowed when it sits in a current-page or open-answer rule or element. */
  const allowed = /aria-current|aria-\[current|isCurrent|details\[open\]|\[open\]|\[aria-current/;
  const bad = SOURCES.filter(({ path }) => !path.endsWith('tokens.css')).flatMap(({ path, text }) => {
    const lines = text.split('\n');
    return lines.flatMap((line, i) => {
      if (!/var\(--rust\)|[a-z]-rust\b/.test(line)) return [];
      const near = lines.slice(Math.max(0, i - 4), i + 1).join('\n');
      return allowed.test(near) ? [] : [`${path}:${i + 1}: ${line.trim()}`];
    });
  });
  assert.deepEqual(bad, []);
});
