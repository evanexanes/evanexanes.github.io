/*
Program name : privacy-names.test.mjs
Description  : Unit tests for the privacy and names gate (gate 8).
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-26

History
Date          Description                       Programmer name
2026-11-26    Initial Implementation            EPPE
2026-11-26    Test empty dist, page-08 links    EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { thirdPartyRequests, cssThirdParty, mentions, pageText, checkTecadvance, readDenyList, checkDenyList } from '../../scripts/gates/privacy-names.mjs';
import { SITE } from '../../src/site/address.mjs';

/* The gate's command, as a file path. */
const GATE = fileURLToPath(new URL('../../scripts/gates/privacy-names.mjs', import.meta.url));

/* Runs the gate's command with the given arguments and extra environment, with no
   deny file set unless the test sets one. Returns its exit code and output. */
const runGate = (args, env = {}) => {
  const base = { ...process.env };
  delete base.PORTFOLIO_DENY_FILE;
  const r = spawnSync(process.execPath, [GATE, ...args], { encoding: 'utf8', env: { ...base, ...env } });
  return { code: r.status, out: `${r.stdout}${r.stderr}` };
};

/* Writes a throwaway folder holding the given files (path: content) and returns its path. */
const makeDir = (files) => {
  const dir = mkdtempSync(join(tmpdir(), 'gate8-'));
  for (const [path, content] of Object.entries(files)) {
    mkdirSync(join(dir, path, '..'), { recursive: true });
    writeFileSync(join(dir, path), content);
  }
  return dir;
};

// Requests to other hosts before any click.

test('an iframe or a font from another host is a request; a link or data-map-src is not', () => {
  const h = '<iframe src="https://maps.google.com/maps?q=x"></iframe><link rel="stylesheet" href="https://fonts.googleapis.com/css2"><a href="https://cal.com/evan-exanes/30min">Book</a><figure data-map-src="https://maps.google.com/x"></figure><img src="assets/favicon.svg">';
  assert.deepEqual(thirdPartyRequests(h).sort(), ['https://fonts.googleapis.com/css2', 'https://maps.google.com/maps?q=x']);
});

test('the site host is SITE by default; another of its addresses, or a scheme-less one elsewhere, is a request', () => {
  const h = `<img src="${SITE}/assets/a.webp"><img src="https://evanexanes.com/assets/b.webp"><script src="//cdn.example.com/x.js"></script>`;
  assert.deepEqual(thirdPartyRequests(h).sort(), ['//cdn.example.com/x.js', 'https://evanexanes.com/assets/b.webp']);
  assert.deepEqual(thirdPartyRequests('<img src="https://evanexanes.com/assets/b.webp">', 'evanexanes.com'), []);
});

test('every kind of embedded request counts, srcset candidates one by one; canonical and data: do not', () => {
  const h = [
    '<link rel="preconnect" href="https://a.example/">',
    '<link rel="dns-prefetch" href="//b.example">',
    '<link rel="preload stylesheet" href="https://c.example/s.css">',
    '<link rel="modulepreload" href="https://d.example/m.js">',
    '<link rel="icon" href="https://e.example/i.png">',
    '<link rel="manifest" href="https://f.example/m.json">',
    '<link rel="canonical" href="https://other.example/page">',
    '<img src="data:image/gif;base64,R0lGOD" srcset="https://g.example/1.png 1x, /local.png 2x, https://h.example/3.png 3x">',
    '<picture><source srcset="https://i.example/a.avif" type="image/avif"><source src="https://j.example/b.webm"></picture>',
    '<video src="https://k.example/v.mp4" poster="https://l.example/p.jpg"></video><audio src="https://m.example/a.mp3"></audio>',
    '<embed src="https://n.example/e.swf"><object data="https://o.example/o.pdf"></object>',
  ].join('');
  assert.deepEqual(thirdPartyRequests(h).sort(), [
    '//b.example', 'https://a.example/', 'https://c.example/s.css', 'https://d.example/m.js', 'https://e.example/i.png',
    'https://f.example/m.json', 'https://g.example/1.png', 'https://h.example/3.png', 'https://i.example/a.avif',
    'https://j.example/b.webm', 'https://k.example/v.mp4', 'https://l.example/p.jpg', 'https://m.example/a.mp3',
    'https://n.example/e.swf', 'https://o.example/o.pdf',
  ]);
});

test('CSS url() and @import to another host count, in a stylesheet, a style element or a style attribute', () => {
  assert.deepEqual(cssThirdParty('a{background:url(https://cdn.example.com/a.png)} b{background:url(/assets/b.png)}'), ['https://cdn.example.com/a.png']);
  const css = `@import url("https://fonts.example/a.css"); @import 'https://fonts.example/b.css'; c{background:url('${SITE}/c.png')} d{src:url(data:font/woff2;base64,AA)}`;
  assert.deepEqual(cssThirdParty(css).sort(), ['https://fonts.example/a.css', 'https://fonts.example/b.css']);
  const h = '<style>p{background:url(https://p.example/p.png)}</style><div style="background-image:url(\'https://q.example/q.png\')"></div>';
  assert.deepEqual(thirdPartyRequests(h).sort(), ['https://p.example/p.png', 'https://q.example/q.png']);
});

// Counting names.

test('mentions matches whole words in any case, a space matches any run of spaces, and the phrase is literal', () => {
  assert.equal(mentions('TECADVANCE and tecadvance-blog and Tecadvanced', 'Tecadvance'), 2);
  assert.equal(mentions('Built for Acme\n  Clinic, not acme clinics.', 'Acme Clinic'), 1);
  assert.equal(mentions('A (c++) note', 'c++'), 1);
  assert.equal(mentions('Made with Coca-Cola, not Coca-Colas. Item #1 sold.', 'Coca-Cola'), 1);
  assert.equal(mentions('Made with Coca-Cola, not Coca-Colas. Item #1 sold.', '#1'), 1);
});

test('page text is what a reader or a search engine reads: title, meta, body, alt and labels, JSON-LD and comments, not code', () => {
  const h = '<html><head><title>Acme one</title><meta name="description" content="Acme two"><meta property="og:title" content="Acme three">'
    + '<script type="application/ld+json">{"name":"Acme four"}</script><script>var a = "Acme code";</script><style>.x{content:"Acme style"}</style></head>'
    + '<body><!-- Acme five --><p>Acme six</p><img src="a.png" alt="Acme seven"><button aria-label="Acme eight"></button><abbr title="Acme nine">A</abbr>'
    + '<input placeholder="Acme ten"><noscript>Acme eleven</noscript><a href="acme.html" class="acme">Link</a></body></html>';
  assert.equal(mentions(pageText(h), 'Acme'), 11);
});

// Tecadvance only where today's site names it.

test('Tecadvance may not appear more often than today on a page that exists today', () => {
  assert.deepEqual(checkTecadvance('06-about', '<body><p>Tecadvance</p></body>', '<body><p>Tecadvance</p></body>'), []);
  assert.deepEqual(checkTecadvance('06-about', '<body></body>', '<body><p>Tecadvance</p></body>'), []);
  assert.equal(checkTecadvance('06-about', '<body><p>Tecadvance, Tecadvance</p></body>', '<body><p>Tecadvance</p></body>').length, 1);
  assert.equal(checkTecadvance('06-about', '<body><img src="a.png" alt="Tecadvance office"><p>Tecadvance</p></body>', '<body><p>Tecadvance</p></body>').length, 1);
});

test('on a new page Tecadvance must sit in a card that links to page 08, and nowhere in the head or structured data', () => {
  assert.deepEqual(checkTecadvance('work', '<body><article><a href="08-case-study-tecadvance-blog.html">Tecadvance blog articles</a></article></body>', null), []);
  assert.deepEqual(checkTecadvance('work', '<body><ul><li><h3>Tecadvance</h3><p>Blog articles.</p><a href="/08-case-study-tecadvance-blog.html#top">Read</a></li></ul></body>', null), []);
  assert.equal(checkTecadvance('work', '<body><p>I work at Tecadvance.</p></body>', null).length, 1);
  assert.equal(checkTecadvance('work', '<body><article><p>Tecadvance</p><a href="06-about.html">About</a></article></body>', null).length, 1);
  assert.equal(checkTecadvance('work', '<html><head><title>Tecadvance work</title></head><body></body></html>', null).length, 1);
  assert.equal(checkTecadvance('work', '<html><head><script type="application/ld+json">{"worksFor":"Tecadvance"}</script></head><body></body></html>', null).length, 1);
});

test('only a link to page 08 on this site makes a card: not another host, not mailto:, not a longer file name', () => {
  /* A new-page card naming Tecadvance whose only link is `href`. */
  const card = (href) => `<body><article><p>Tecadvance</p><a href="${href}">Read</a></article></body>`;
  for (const href of ['08-case-study-tecadvance-blog.html?x=1#top', '/08-case-study-tecadvance-blog.html', `${SITE}/08-case-study-tecadvance-blog.html`]) {
    assert.deepEqual(checkTecadvance('work', card(href), null), [], href);
  }
  for (const href of ['https://other.example/08-case-study-tecadvance-blog.html', 'mailto:08-case-study-tecadvance-blog.html', 'old-08-case-study-tecadvance-blog.html']) {
    assert.equal(checkTecadvance('work', card(href), null).length, 1, href);
  }
});

// The deny list of other names.

test("the deny list skips comments and blank lines and keeps each phrase's line number", () => {
  const dir = makeDir({ 'deny.txt': '# author: claude\n# for gate 8\n\nAcme Clinic\n  Globex  \n' });
  assert.deepEqual(readDenyList(join(dir, 'deny.txt')), [{ line: 4, phrase: 'Acme Clinic' }, { line: 5, phrase: 'Globex' }]);
});

test("deny-list hits are reported by line number, never by name, and today's count is allowed", () => {
  const list = [{ line: 3, phrase: 'Acme Clinic' }];
  assert.deepEqual(checkDenyList('02-case-study-corporate', '<body>Acme Clinic</body>', '<body></body>', list), ['deny-list line 3: 1 mentions, today 0']);
  assert.doesNotMatch(checkDenyList('02-case-study-corporate', '<body>Acme Clinic</body>', '<body></body>', list).join(), /Acme/i);
  assert.deepEqual(checkDenyList('08-case-study-tecadvance-blog', '<body>Acme Clinic</body>', '<body>Acme Clinic</body>', list), []);
  assert.equal(checkDenyList('work', '<body><img src="a.png" alt="Acme Clinic"></body>', null, list).length, 1);
});

// The command.

test('the command reports requests and Tecadvance, and skips names without a deny file', () => {
  const clean = makeDir({
    'index.html': '<html><head><title>Home</title></head><body><main><p>Hello.</p></main></body></html>',
    'work.html': '<html><body><main><article><a href="08-case-study-tecadvance-blog.html">Tecadvance blog articles</a></article></main></body></html>',
    '_astro/site.css': 'body{background:url(/assets/bg.webp)}',
  });
  const ok = runGate(['--dist', clean]);
  assert.equal(ok.code, 0, ok.out);
  assert.match(ok.out, /^privacy: 0 third-party requests$/m);
  assert.match(ok.out, /^tecadvance: 0 problems$/m);
  assert.match(ok.out, /^SKIPPED names: no deny file$/m);

  const bad = makeDir({
    'index.html': '<html><body><main><script src="https://cdn.example.com/x.js"></script></main></body></html>',
    'work.html': '<html><body><main><p>I work at Tecadvance.</p></main></body></html>',
    '_astro/site.css': 'body{background:url(https://cdn.example.com/bg.webp)}',
  });
  const r = runGate(['--dist', bad]);
  assert.equal(r.code, 1, r.out);
  assert.match(r.out, /^FAIL index: .*https:\/\/cdn\.example\.com\/x\.js/m);
  assert.match(r.out, /^FAIL _astro\/site\.css: .*https:\/\/cdn\.example\.com\/bg\.webp/m);
  assert.match(r.out, /^FAIL work: .*Tecadvance/m);
  assert.match(r.out, /^privacy: 2 third-party requests$/m);
  assert.match(r.out, /^tecadvance: 1 problems?$/m);
});

test('the command checks names from --deny or PORTFOLIO_DENY_FILE, and never prints a name', () => {
  const dist = makeDir({ 'work.html': '<html><body><main><p>Built for Acme Clinic.</p></main></body></html>' });
  const deny = join(makeDir({ 'deny.txt': '# author: claude\nAcme Clinic\n' }), 'deny.txt');
  for (const r of [runGate(['--dist', dist, '--deny', deny]), runGate(['--dist', dist], { PORTFOLIO_DENY_FILE: deny })]) {
    assert.equal(r.code, 1, r.out);
    assert.match(r.out, /^FAIL work: deny-list line 2: 1 mentions, today 0$/m);
    assert.match(r.out, /^names: 1 problems?$/m);
    assert.doesNotMatch(r.out, /Acme/i);
  }
  const ok = runGate(['--dist', makeDir({ 'work.html': '<html><body><main><p>Hello.</p></main></body></html>' }), '--deny', deny]);
  assert.equal(ok.code, 0, ok.out);
  assert.match(ok.out, /^names: 0 problems$/m);
});

test('a missing or empty build folder fails instead of reporting nothing found', () => {
  for (const dist of [join(makeDir({}), 'no-such-folder'), makeDir({})]) {
    const r = runGate(['--dist', dist]);
    assert.equal(r.code, 1, r.out);
    assert.match(r.out, /^FAIL dist: no built pages in /m);
  }
});

test('a deny file that cannot be read fails, and a bad option prints the usage', () => {
  const dist = makeDir({ 'work.html': '<html><body><main></main></body></html>' });
  const missing = runGate(['--dist', dist, '--deny', join(dist, 'no-such-file.txt')]);
  assert.equal(missing.code, 1, missing.out);
  assert.match(missing.out, /^FAIL names: cannot read deny file /m);
  for (const args of [['--dist'], ['--nope']]) {
    const r = runGate(args);
    assert.equal(r.code, 1, r.out);
    assert.match(r.out, /usage: node scripts\/gates\/privacy-names\.mjs/);
  }
});
