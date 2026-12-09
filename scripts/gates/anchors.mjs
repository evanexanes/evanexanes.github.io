/*
Program name : anchors.mjs
Description  : Gate 10: verifies every same-site fragment link resolves to an existing id in dist.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from './lib.mjs';
import { SITE } from '../../src/site/address.mjs';
import { PROJECT_SITES } from '../../src/site/pages.mjs';

/* Checks whether a parsed DOM document defines an element with the given id or anchor name. */
function hasAnchor(doc, id) {
  if (doc.getElementById && doc.getElementById(id)) return true;
  for (const el of doc.querySelectorAll('[id]')) {
    if (el.getAttribute('id') === id) return true;
  }
  for (const a of doc.querySelectorAll('a[name]')) {
    if (a.getAttribute('name') === id) return true;
  }
  return false;
}

/* Recursively collects sorted relative HTML paths under distDir. */
function collectHtmlFiles(distDir) {
  const htmlFiles = [];
  for (const entry of readdirSync(distDir, { recursive: true })) {
    const rel = (typeof entry === 'string' ? entry : entry.name).replaceAll('\\', '/');
    if (!rel.endsWith('.html')) continue;
    const full = join(distDir, rel);
    try {
      if (statSync(full).isFile()) htmlFiles.push(rel);
    } catch {}
  }
  return htmlFiles.sort();
}

/* Returns an array of { page, href } objects for every broken internal fragment link in distDir. */
export function checkAnchors(distDir) {
  const broken = [];
  if (!existsSync(distDir)) return broken;

  const docCache = new Map();
  const siteOrigin = new URL(SITE).origin;

  /* Reads and caches parsed DOM for a built HTML file. */
  function getDoc(filePath) {
    if (!docCache.has(filePath)) {
      docCache.set(filePath, parse(readFileSync(filePath, 'utf8')));
    }
    return docCache.get(filePath);
  }

  for (const page of collectHtmlFiles(distDir)) {
    const doc = getDoc(join(distDir, page));
    const pageUrl = new URL(page, SITE);

    for (const el of doc.querySelectorAll('a[href]')) {
      const href = el.getAttribute('href') || '';
      if (!href.includes('#')) continue;
      if (href === '#' || href === '#top') continue;

      let resolved;
      try {
        resolved = new URL(href, pageUrl);
      } catch {
        broken.push({ page, href });
        continue;
      }

      if ((resolved.protocol !== 'http:' && resolved.protocol !== 'https:') || resolved.origin !== siteOrigin) {
        continue;
      }

      let pathname;
      try {
        pathname = decodeURIComponent(resolved.pathname);
      } catch {
        pathname = resolved.pathname;
      }

      const isProjectSite = PROJECT_SITES.some((name) => pathname === `/${name}` || pathname.startsWith(`/${name}/`));
      if (isProjectSite) continue;

      const targetPath = pathname.endsWith('/') ? `${pathname}index.html` : pathname;
      const relTarget = targetPath.replace(/^\//, '');
      if (!relTarget.endsWith('.html')) continue;

      const fullTarget = join(distDir, relTarget);
      let isFile = false;
      try {
        isFile = statSync(fullTarget).isFile();
      } catch {
        isFile = false;
      }
      if (!isFile) {
        broken.push({ page, href });
        continue;
      }

      if (!resolved.hash || resolved.hash === '#' || resolved.hash === '#top') continue;

      let id;
      try {
        id = decodeURIComponent(resolved.hash.slice(1));
      } catch {
        broken.push({ page, href });
        continue;
      }

      if (!id || id === 'top') continue;
      if (!hasAnchor(getDoc(fullTarget), id)) {
        broken.push({ page, href });
      }
    }
  }

  return broken;
}

/* Parses CLI arguments for --dist <dir>. */
function parseArgs(argv) {
  let dist = 'dist';
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--dist') {
      i += 1;
      if (i >= argv.length || argv[i].startsWith('--')) return null;
      dist = argv[i];
    } else {
      return null;
    }
  }
  return { dist };
}

/* Runs the fragment anchor gate CLI against the specified dist directory. */
function main() {
  const parsed = parseArgs(process.argv.slice(2));
  if (!parsed) {
    console.log('usage: node scripts/gates/anchors.mjs [--dist <dir>]');
    process.exitCode = 1;
    return;
  }

  const { dist } = parsed;
  if (!existsSync(dist)) {
    console.log(`FAIL missing dist: ${dist}`);
    process.exitCode = 1;
    return;
  }

  const broken = checkAnchors(dist);
  for (const item of broken) {
    console.log(`BROKEN ${item.page}: ${item.href}`);
  }
  console.log(`anchors: ${broken.length} broken`);
  process.exitCode = broken.length > 0 ? 1 : 0;
}

/* Runs the gate only when executed directly as a CLI command. */
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  main();
}
