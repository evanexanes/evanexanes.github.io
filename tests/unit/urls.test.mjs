/*
Program name : urls.test.mjs
Description  : Unit tests for the URL gate: expected paths, broken links, HTTP check.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-22

History
Date          Description                       Programmer name
2026-11-22    Initial Implementation            EPPE
2026-11-28    Test missing dist & bad percent   EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, mkdirSync } from 'node:fs';
import { createServer } from 'node:http';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { expectedPaths, missingInDist, brokenInternalLinks, checkHttp } from '../../scripts/gates/urls.mjs';
import { SITE } from '../../src/site/address.mjs';

/* Makes a throwaway dist folder holding the given files (path: content). */
const makeDist = (files) => {
  const dir = mkdtempSync(join(tmpdir(), 'dist-'));
  for (const [path, content] of Object.entries(files)) {
    mkdirSync(join(dir, path, '..'), { recursive: true });
    writeFileSync(join(dir, path), content);
  }
  return dir;
};
/* The broken links of a dist folder as sorted "ref:reason" strings. */
const broken = (dir) => brokenInternalLinks(dir).map((x) => `${x.ref}:${x.reason}`).sort();

test("today's indexed set is 50 paths, without testimonials or fonts", () => {
  const p = expectedPaths('main');
  assert.equal(p.length, 50);
  assert.equal(new Set(p).size, 50);
  assert.ok(p.includes('index.html') && p.includes('assets/Evan_Exanes_CV.pdf'));
  assert.ok(p.includes('06-about.html') && p.includes('assets/favicon.svg') && p.includes('assets/logo-apc.webp'));
  assert.equal(p.filter((x) => x.startsWith('assets/certificates/')).length, 33);
  assert.equal(p.filter((x) => x.endsWith('.html')).length, 11);
  assert.ok(!p.some((x) => x.includes('testimonials') || x.includes('fonts') || x.includes('://')));
});
test('missingInDist names exactly the paths that are not files', () => {
  const dir = makeDist({ 'index.html': '<p>x</p>', 'assets/a.pdf': 'x' });
  assert.deepEqual(missingInDist(dir, ['index.html', 'assets/a.pdf', 'assets/b.pdf', '06-about.html']), ['assets/b.pdf', '06-about.html']);
});
test('a missing file and a missing anchor are reported; external links and project sites are not', () => {
  const dir = makeDist({ 'index.html': `<main><section id="work"></section><a href="06-about.html">A</a><a href="index.html#work">W</a><a href="index.html#gone">G</a><a href="https://example.org/x">X</a><a href="mailto:a@b.c">M</a><a href="${SITE}/corporate-website/">C</a><a href="${SITE}/nope.html">N</a></main>` });
  assert.deepEqual(broken(dir), ['06-about.html:missing file', `${SITE}/nope.html:missing file`, 'index.html#gone:missing anchor']);
});
test('a link is read the way a browser reads it: root-relative, same-page, query and top', () => {
  const dir = makeDist({
    'index.html': '<main id="main"><a href="/06-about.html">R</a><a href="/_astro/x.css">C</a><a href="#main">S</a><a href="#nope">N</a><a href="#top">T</a><a href="#">E</a><a href="06-about.html?theme=dark#team">Q</a><a href="/">H</a></main>',
    '06-about.html': '<main><h2 id="team">Team</h2></main>',
    '_astro/x.css': 'a{}',
  });
  assert.deepEqual(broken(dir), ['#nope:missing anchor']);
});
test('images and srcset candidates are checked, and a page in a subfolder resolves from its own folder', () => {
  const dir = makeDist({
    'index.html': '<img src="assets/a.webp"><img srcset="assets/a.webp 720w, assets/gone-1080.webp 1080w" src="assets/a.webp"><picture><source srcset="assets/gone.webp"></picture><link rel="icon" href="assets/favicon.svg">',
    'assets/a.webp': 'x',
    'assets/favicon.svg': '<svg/>',
    'sub/page.html': '<a href="../index.html">up</a><a href="sibling.html">gone</a>',
  });
  assert.deepEqual(broken(dir), ['assets/gone-1080.webp:missing file', 'assets/gone.webp:missing file', 'sibling.html:missing file']);
});
test('a canonical link at the site address is checked like any other', () => {
  const dir = makeDist({ 'index.html': `<head><link rel="canonical" href="${SITE}/"></head>`, '06-about.html': `<head><link rel="canonical" href="${SITE}/06-about.html"></head>` });
  assert.deepEqual(broken(dir), []);
  const bad = makeDist({ 'index.html': `<head><link rel="canonical" href="${SITE}/06-about.html"></head>` });
  assert.deepEqual(broken(bad), [`${SITE}/06-about.html:missing file`]);
});
test('checkHttp reports non-200 only, asks for Home as /, and waits for a server that starts late', async () => {
  // A local server: 200 for / and /ok.html, 404 for everything else, including /index.html.
  // It closes each connection, so fetch keeps no pooled socket to a server that is about to stop.
  const server = createServer((req, res) => { res.setHeader('Connection', 'close'); res.statusCode = ['/', '/ok.html'].includes(req.url) ? 200 : 404; res.end('x'); });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const { port } = server.address();
  try {
    assert.deepEqual(await checkHttp(`http://127.0.0.1:${port}`, ['index.html', 'ok.html', 'missing.html']), [{ path: 'missing.html', status: 404 }]);
  } finally { await new Promise((r) => server.close(r)); }
  // Same port, no server yet: the check retries, then succeeds once the server is up.
  const late = createServer((req, res) => { res.end('x'); });
  const pending = checkHttp(`http://127.0.0.1:${port}`, ['index.html']);
  await new Promise((r) => setTimeout(r, 700));
  await new Promise((r) => late.listen(port, '127.0.0.1', r));
  try { assert.deepEqual(await pending, []); } finally { await new Promise((r) => late.close(r)); }
});
test('malformed percent hash is reported as broken instead of throwing, and missing dist exits 1 cleanly', () => {
  const dir = makeDist({ 'index.html': '<main><a href="index.html#%E0%A4%A">Bad</a></main>' });
  assert.deepEqual(broken(dir), ['index.html#%E0%A4%A:malformed anchor']);
  const cli = fileURLToPath(new URL('../../scripts/gates/urls.mjs', import.meta.url));
  const res = spawnSync(process.execPath, [cli, '--dist', join(tmpdir(), 'no-such-dist-dir-12345')], { encoding: 'utf8' });
  assert.equal(res.status, 1);
  assert.doesNotMatch(res.stderr, /ENOENT/);
  assert.match(res.stdout, /FAIL|missing/i);
});
