/*
Program name : matrix.mjs
Description  : Gate 5: opens every built page at six widths in both themes and reports problems.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-06

History
Date          Description                       Programmer name
2026-12-06    Initial Implementation            EPPE
2026-12-06    Check nav links show without JS   EPPE
2026-12-07    Squash for launch                 EPPE
2026-12-10    List nested blog HTML pages       EPPE
*/

import { createServer } from 'node:http';
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync, existsSync, statSync } from 'node:fs';
import { extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

/* The six widths the spec names, in pixels. */
const WIDTHS = [320, 360, 390, 768, 1280, 1440];
/* The two themes, set through the ?theme= query the page's own script reads. */
const THEMES = ['light', 'dark'];
/* The browser to drive; CHROME_PATH overrides it. */
const CHROME = process.env.CHROME_PATH || '/home/evanx/.local/bin/google-chrome';
/* File types the local static server answers with. */
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml',
  '.txt': 'text/plain',
  '.pdf': 'application/pdf',
};

/* Reads the command line: --dist <dir>, --mode matrix|nojs|storage, --out <file>, --compare <file>. */
export function parseArgs(argv) {
  const args = { dist: 'dist', mode: 'matrix', out: '', compare: '' };
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--dist') args.dist = argv[++i];
    else if (argv[i] === '--mode') args.mode = argv[++i];
    else if (argv[i] === '--out') args.out = argv[++i];
    else if (argv[i] === '--compare') args.compare = argv[++i];
  }
  return args;
}

/* Serves the dist folder on a random local port and returns the server and its origin. */
export async function serve(dist) {
  const root = resolve(dist);
  const server = createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');
    let file = join(root, decodeURIComponent(url.pathname));
    if (!file.startsWith(root)) {
      res.writeHead(403).end();
      return;
    }
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
    if (!existsSync(file)) {
      res.writeHead(404).end('not found');
      return;
    }
    res.writeHead(200, { 'content-type': TYPES[extname(file)] || 'application/octet-stream' });
    res.end(readFileSync(file));
  });
  await new Promise((done) => server.listen(0, '127.0.0.1', done));
  return { server, origin: `http://127.0.0.1:${server.address().port}` };
}

/* Lists the built pages: every .html file under dist, including /blog/ articles. */
export function listPages(dist) {
  const out = [];
  for (const entry of readdirSync(dist, { recursive: true })) {
    const rel = (typeof entry === 'string' ? entry : entry.name).replaceAll('\\', '/');
    if (!rel.endsWith('.html')) continue;
    try {
      if (statSync(join(dist, rel)).isFile()) out.push(rel);
    } catch {}
  }
  return out.sort();
}

/* Opens one page and returns the problems it shows; the screenshot hash is returned too. */
async function check(browser, origin, page, width, theme, mode) {
  const tab = await browser.newPage();
  const problems = [];
  await tab.setViewport({ width, height: 900 });
  if (mode === 'nojs') await tab.setJavaScriptEnabled(false);
  if (mode === 'storage') {
    // Makes localStorage and sessionStorage throw, as a browser in private mode can.
    await tab.evaluateOnNewDocument(() => {
      const blocked = { get() { throw new DOMException('blocked', 'SecurityError'); } };
      Object.defineProperty(window, 'localStorage', blocked);
      Object.defineProperty(window, 'sessionStorage', blocked);
    });
  }
  tab.on('pageerror', (error) => problems.push(`page error: ${error.message}`));
  tab.on('console', (message) => {
    if (message.type() === 'error') problems.push(`console error: ${message.text()}`);
  });
  tab.on('requestfailed', (request) => problems.push(`request failed: ${request.url()}`));
  tab.on('response', (response) => {
    const status = response.status();
    if (status >= 400) problems.push(`HTTP ${status}: ${response.url()}`);
  });
  tab.on('request', (request) => {
    const url = request.url();
    if (!url.startsWith(origin) && !url.startsWith('data:') && !url.startsWith('blob:')) {
      problems.push(`third-party request: ${url}`);
    }
  });
  await tab.goto(`${origin}/${page}?theme=${theme}`, { waitUntil: 'networkidle0' });
  const facts = await tab.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
    theme: document.documentElement.getAttribute('data-theme'),
    words: (document.querySelector('main')?.innerText || '').split(/\s+/).filter(Boolean).length,
    // Counts header navigation links a visitor can actually see (not display:none).
    navLinksShown: [...document.querySelectorAll('header nav a')].filter((a) => a.getClientRects().length > 0).length,
  }));
  if (facts.scrollWidth > facts.innerWidth) {
    problems.push(`horizontal scroll: page is ${facts.scrollWidth}px in a ${facts.innerWidth}px window`);
  }
  if (mode !== 'nojs' && facts.theme !== theme) {
    problems.push(`theme is "${facts.theme}", wanted "${theme}"`);
  }
  if (facts.words < 50) problems.push(`main holds only ${facts.words} words`);
  if (mode === 'nojs' && facts.navLinksShown === 0) problems.push('no header navigation link is visible with JavaScript off');
  const png = await tab.screenshot({ fullPage: true });
  await tab.close();
  return { problems, hash: createHash('sha1').update(png).digest('hex').slice(0, 12) };
}

/* Runs the whole matrix and returns { total, problems, hashes }. */
export async function run({ dist, mode }) {
  const { server, origin } = await serve(dist);
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true });
  const problems = [];
  const hashes = {};
  let total = 0;
  try {
    for (const page of listPages(dist)) {
      for (const width of WIDTHS) {
        for (const theme of THEMES) {
          const key = `${page}|${width}|${theme}`;
          const result = await check(browser, origin, page, width, theme, mode);
          total += 1;
          hashes[key] = result.hash;
          for (const text of result.problems) {
            // A 304 answer is a cache hit, not a failure.
            if (!/HTTP 304/.test(text)) problems.push(`${key}: ${text}`);
          }
        }
      }
    }
  } finally {
    await browser.close();
    server.close();
  }
  return { total, problems, hashes };
}

/* Compares two hash maps and returns the keys whose screenshots differ or are missing. */
export function diffHashes(before, after) {
  const keys = new Set([...Object.keys(before), ...Object.keys(after)]);
  return [...keys].filter((key) => before[key] !== after[key]).sort();
}

/* Entry point: runs the matrix, prints the digest and sets the exit code. */
async function main() {
  const args = parseArgs(process.argv.slice(2));
  const { total, problems, hashes } = await run(args);
  console.log(`matrix (${args.mode}): ${total} page views, ${problems.length} problem(s)`);
  for (const text of problems.slice(0, 40)) console.log(`  ${text}`);
  if (args.out) writeFileSync(args.out, JSON.stringify(hashes, null, 2));
  let changed = [];
  if (args.compare) {
    changed = diffHashes(JSON.parse(readFileSync(args.compare, 'utf8')), hashes);
    console.log(`compare: ${changed.length} screenshot(s) differ from ${args.compare}`);
    for (const key of changed.slice(0, 40)) console.log(`  ${key}`);
  }
  process.exit(problems.length || changed.length ? 1 : 0);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
