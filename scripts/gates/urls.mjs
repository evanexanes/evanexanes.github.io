/*
Program name : urls.mjs
Description  : Gate 2: checks expected URLs, missing dist files, and broken links.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-22

History
Date          Description                       Programmer name
2026-11-22    Initial Implementation            EPPE
2026-11-28    Fix Gate 2 label & edge guards    EPPE
*/

import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse, gitShow } from './lib.mjs';
import { SITE } from '../../src/site/address.mjs';
import { PROJECT_SITES } from '../../src/site/pages.mjs';

// Regular expression matching all assets expected to be indexed.
const ASSET_PATTERN = /^assets\/(Evan_Exanes_CV\.pdf|certificates\/[^/]+\.pdf|evan-exanes-portrait-\d+\.webp|logo-[a-z]+\.webp|favicon\.svg)$/;

/* Returns the list of expected file paths relative to site root. */
export function expectedPaths(baseline = 'main') {
  // Extract loc tags from git baseline sitemap.xml.
  const xml = gitShow(baseline, 'sitemap.xml');
  const pagePaths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => {
    const pathname = new URL(m[1].trim()).pathname.replace(/^\//, '');
    return pathname === '' ? 'index.html' : pathname;
  });

  // Query git ls-tree for indexed asset files matching the asset pattern.
  const out = execFileSync('git', ['ls-tree', '-r', '--name-only', baseline, '--', 'assets'], {
    encoding: 'utf8',
  });
  const assetPaths = out
    .split('\n')
    .filter((line) => ASSET_PATTERN.test(line))
    .sort();

  // Combine page paths in sitemap order followed by sorted asset paths.
  return [...pagePaths, ...assetPaths];
}

/* Returns paths from the list that do not exist as files under distDir. */
export function missingInDist(distDir, paths) {
  // Filter paths that are not existing files in distDir.
  return paths.filter((path) => {
    const fullPath = join(distDir, path);
    try {
      return !statSync(fullPath).isFile();
    } catch {
      return true;
    }
  });
}

/* Checks whether a DOM document contains an element with the given id or anchor name. */
function hasAnchor(doc, hashText) {
  // Check element by ID if getElementById is supported.
  if (doc.getElementById && doc.getElementById(hashText)) return true;

  // Search through all elements having an id attribute.
  for (const el of doc.querySelectorAll('[id]')) {
    if (el.getAttribute('id') === hashText) return true;
  }

  // Search through anchor elements having a name attribute.
  for (const a of doc.querySelectorAll('a[name]')) {
    if (a.getAttribute('name') === hashText) return true;
  }

  return false;
}

/* Finds broken internal file references or missing anchors in all dist HTML files. */
export function brokenInternalLinks(distDir) {
  const problems = [];
  const docCache = new Map();

  /* Parses and caches linkedom document for a target file. */
  function getDoc(filePath) {
    if (!docCache.has(filePath)) {
      const content = readFileSync(filePath, 'utf8');
      docCache.set(filePath, parse(content));
    }
    return docCache.get(filePath);
  }

  if (!existsSync(distDir)) {
    return problems;
  }
  // Collect all HTML files under distDir recursively.
  const entries = readdirSync(distDir, { recursive: true });
  const htmlFiles = [];
  for (const entry of entries) {
    const normalized = (typeof entry === 'string' ? entry : entry.name).replaceAll('\\', '/');
    if (normalized.endsWith('.html')) {
      const fullPath = join(distDir, normalized);
      try {
        if (statSync(fullPath).isFile()) {
          htmlFiles.push(normalized);
        }
      } catch {}
    }
  }
  htmlFiles.sort();

  const siteOrigin = new URL(SITE).origin;

  // Inspect references in each HTML file.
  for (const page of htmlFiles) {
    const pageHtml = readFileSync(join(distDir, page), 'utf8');
    const doc = parse(pageHtml);
    const pageUrl = new URL(page, SITE);

    // Extract all candidate references from relevant elements.
    const refs = [];
    const elements = doc.querySelectorAll('a[href], link[href], img[src], img[srcset], source[srcset]');
    for (const el of elements) {
      const tag = el.tagName.toLowerCase();
      if ((tag === 'a' || tag === 'link') && el.hasAttribute('href')) {
        refs.push(el.getAttribute('href'));
      }
      if (tag === 'img' && el.hasAttribute('src')) {
        refs.push(el.getAttribute('src'));
      }
      if ((tag === 'img' || tag === 'source') && el.hasAttribute('srcset')) {
        const srcset = el.getAttribute('srcset') || '';
        for (const part of srcset.split(',')) {
          const candidate = part.trim().split(/\s+/)[0];
          if (candidate) refs.push(candidate);
        }
      }
    }

    // Validate each reference according to browser resolution rules.
    for (const ref of refs) {
      // 1. Resolve relative to pageUrl and ensure http/https on the same site origin.
      let resolved;
      try {
        resolved = new URL(ref, pageUrl);
      } catch {
        continue;
      }

      if ((resolved.protocol !== 'http:' && resolved.protocol !== 'https:') || resolved.origin !== siteOrigin) {
        continue;
      }

      // 2. Decode pathname and skip references belonging to other project repositories.
      let pathname;
      try {
        pathname = decodeURIComponent(resolved.pathname);
      } catch {
        pathname = resolved.pathname;
      }

      const isProjectSite = PROJECT_SITES.some((name) => pathname === `/${name}` || pathname.startsWith(`/${name}/`));
      if (isProjectSite) {
        continue;
      }

      // 3. Resolve directory trailing slash to index.html and verify file existence.
      let targetPath = pathname;
      if (targetPath.endsWith('/')) {
        targetPath += 'index.html';
      }
      const relTarget = targetPath.replace(/^\//, '');
      const fullTarget = join(distDir, relTarget);

      let isFile = false;
      try {
        isFile = statSync(fullTarget).isFile();
      } catch {
        isFile = false;
      }

      if (!isFile) {
        problems.push({ page, ref, reason: 'missing file' });
        continue;
      }

      // 4. Validate non-empty fragment anchors on HTML target files.
      if (resolved.hash && resolved.hash !== '#' && resolved.hash !== '#top' && relTarget.endsWith('.html')) {
        let hashText;
        try {
          hashText = decodeURIComponent(resolved.hash.slice(1));
        } catch {
          problems.push({ page, ref, reason: 'malformed anchor' });
          continue;
        }
        const targetDoc = getDoc(fullTarget);
        if (!hasAnchor(targetDoc, hashText)) {
          problems.push({ page, ref, reason: 'missing anchor' });
        }
      }
    }
  }

  return problems;
}

/* Checks whether an error is caused by a refused connection. */
function isConnectionRefused(err) {
  if (!err) return false;
  if (err.code === 'ECONNREFUSED') return true;
  if (err.cause) {
    if (err.cause.code === 'ECONNREFUSED') return true;
    if (Array.isArray(err.cause.errors) && err.cause.errors.some((e) => e.code === 'ECONNREFUSED')) return true;
    if (String(err.cause).includes('ECONNREFUSED')) return true;
  }
  const msg = `${err.message || ''} ${err.cause || ''}`.toLowerCase();
  return msg.includes('econnrefused') || msg.includes('connection refused');
}

/* Performs HTTP requests against base URL for each path and reports non-200 responses. */
export async function checkHttp(base, paths) {
  const failures = [];

  // Query each path sequentially.
  for (const path of paths) {
    const pathPart = path === 'index.html' ? '/' : `/${path}`;
    const targetUrl = new URL(pathPart, base).href;
    const startTime = Date.now();

    // Retry loop on connection refused up to 10 seconds.
    while (true) {
      try {
        const res = await fetch(targetUrl, { redirect: 'manual' });
        await res.text().catch(() => {});
        if (res.status !== 200) {
          failures.push({ path, status: res.status });
        }
        break;
      } catch (err) {
        if (isConnectionRefused(err) && (Date.now() - startTime < 10000)) {
          await new Promise((resolve) => setTimeout(resolve, 250));
          if (Date.now() - startTime >= 10000) {
            failures.push({ path, status: 0 });
            break;
          }
          continue;
        }
        failures.push({ path, status: 0 });
        break;
      }
    }
  }

  return failures;
}

/* Parses command-line arguments for the URLs gate. */
function parseArgs(argv) {
  let dist = null;
  let base = null;
  let baseline = 'main';

  // Read arguments sequentially.
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--dist') {
      i += 1;
      if (i >= argv.length || argv[i].startsWith('--')) return null;
      dist = argv[i];
    } else if (arg === '--base') {
      i += 1;
      if (i >= argv.length || argv[i].startsWith('--')) return null;
      base = argv[i];
    } else if (arg === '--baseline') {
      i += 1;
      if (i >= argv.length || argv[i].startsWith('--')) return null;
      baseline = argv[i];
    } else {
      return null;
    }
  }

  if (!dist && !base) return null;
  return { dist, base, baseline };
}

/* Runs the URLs gate CLI when invoked directly from the command line. */
async function main() {
  // Parse command line options.
  const parsed = parseArgs(process.argv.slice(2));
  if (!parsed) {
    console.log('usage: node scripts/gates/urls.mjs [--dist <dir>] [--base <url>] [--baseline <ref>]');
    process.exitCode = 1;
    return;
  }

  const { dist, base, baseline } = parsed;
  let failed = false;

  // Check built files and internal links when --dist is provided.
  if (dist) {
    const expected = expectedPaths(baseline);
    const missing = missingInDist(dist, expected);
    for (const p of missing) {
      console.log(`MISSING ${p}`);
    }

    const broken = brokenInternalLinks(dist);
    for (const b of broken) {
      console.log(`BROKEN ${b.page}: ${b.ref} (${b.reason})`);
    }

    const present = expected.length - missing.length;
    console.log(`urls: ${present} of ${expected.length} present, ${broken.length} broken links`);

    if (missing.length > 0 || broken.length > 0) {
      failed = true;
    }
  }

  // Check HTTP status of paths when --base is provided.
  if (base) {
    const expected = expectedPaths(baseline);
    const httpFailures = await checkHttp(base, expected);
    for (const h of httpFailures) {
      console.log(`HTTP ${h.status} ${h.path}`);
    }

    console.log(`urls: http ${httpFailures.length} non-200 of ${expected.length} checked`);

    if (httpFailures.length > 0) {
      failed = true;
    }
  }

  // Set exit code to 1 on failure, 0 on success.
  process.exitCode = failed ? 1 : 0;
}

/* Runs the gate only when this file is the command, never when a test imports it. */
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  await main();
}
