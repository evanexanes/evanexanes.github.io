/*
Program name : privacy-names.mjs
Description  : Gate 8: no third-party requests, and no names beyond today's.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-26

History
Date          Description                       Programmer name
2026-11-26    Initial Implementation            EPPE
2026-11-26    Fail on empty dist, strict links  EPPE
*/

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse, textOf, gitShow } from './lib.mjs';
import { SITE } from '../../src/site/address.mjs';

/* Link rel values that trigger external network requests before user interaction. */
const EMBEDDED_LINK_RELS = new Set([
  'stylesheet',
  'preload',
  'modulepreload',
  'preconnect',
  'dns-prefetch',
  'icon',
  'manifest',
]);

/* Matches CSS @import statements and url expressions. */
const CSS_URL_PATTERN = /(?:@import\s*(?:'([^']*)'|"([^"]*)")|url\(\s*(?:'([^']*)'|"([^"]*)"|([^'")\s]+))\s*\))/gi;

/* Extracts the lowercase hostname from a host string or full address. */
function getHost(hostOrUrl) {
  if (!hostOrUrl || typeof hostOrUrl !== 'string') return '';
  try {
    if (hostOrUrl.includes('://')) return new URL(hostOrUrl).hostname.toLowerCase();
    return new URL(`https://${hostOrUrl}`).hostname.toLowerCase();
  } catch {
    return hostOrUrl.toLowerCase();
  }
}

/* Returns true if a URL is absolute and targets a host other than the site host. */
function isThirdParty(rawUrl, siteHost) {
  if (!rawUrl || typeof rawUrl !== 'string') return false;
  if (!/^(?:https?:\/\/|\/\/)/i.test(rawUrl)) return false;
  try {
    const parsed = new URL(rawUrl, 'https://placeholder.invalid/');
    const host = parsed.hostname.toLowerCase();
    const expected = getHost(siteHost);
    return host !== '' && host !== expected;
  } catch {
    return false;
  }
}

/* Extracts image candidate URLs from a srcset attribute string. */
function candidatesFromSrcset(srcset) {
  if (!srcset || typeof srcset !== 'string') return [];
  const out = [];
  for (const part of srcset.split(',')) {
    const trimmed = part.trim();
    if (trimmed) {
      const token = trimmed.split(/\s+/)[0];
      if (token) out.push(token);
    }
  }
  return out;
}

/* Recursively walks DOM elements in document order and executes a callback. */
function walkElements(root, callback) {
  if (!root) return;
  if (root.nodeType === 1) {
    callback(root);
  }
  if (root.childNodes) {
    for (const child of root.childNodes) {
      walkElements(child, callback);
    }
  }
}

/* Returns all third-party request URLs embedded in the HTML markup. */
export function thirdPartyRequests(html, siteHost = new URL(SITE).hostname) {
  if (!html || typeof html !== 'string') return [];
  const doc = parse(html);
  if (!doc) return [];

  const requests = [];

  /* Checks a candidate URL and appends it when it points to another host. */
  const check = (rawUrl) => {
    if (isThirdParty(rawUrl, siteHost)) {
      requests.push(rawUrl);
    }
  };

  walkElements(doc, (el) => {
    const tag = (el.tagName || '').toLowerCase();

    // Embedded CSS inside style elements.
    if (tag === 'style') {
      const urls = cssThirdParty(el.textContent || '', siteHost);
      for (const u of urls) requests.push(u);
    }

    // Stylesheet, font, icon, and preload link tags.
    if (tag === 'link') {
      const relAttr = el.getAttribute('rel');
      if (relAttr) {
        const rels = relAttr.toLowerCase().split(/\s+/);
        if (rels.some((r) => EMBEDDED_LINK_RELS.has(r))) {
          check(el.getAttribute('href'));
        }
      }
    }

    // Scripts with external source addresses.
    if (tag === 'script') {
      check(el.getAttribute('src'));
    }

    // Embedded browsing contexts.
    if (tag === 'iframe') {
      check(el.getAttribute('src'));
    }

    // Image tags with src or srcset candidates.
    if (tag === 'img') {
      check(el.getAttribute('src'));
      for (const u of candidatesFromSrcset(el.getAttribute('srcset'))) {
        check(u);
      }
    }

    // Picture and media source elements.
    if (tag === 'source') {
      check(el.getAttribute('src'));
      for (const u of candidatesFromSrcset(el.getAttribute('srcset'))) {
        check(u);
      }
    }

    // Video media elements with playback or poster image addresses.
    if (tag === 'video') {
      check(el.getAttribute('src'));
      check(el.getAttribute('poster'));
    }

    // Audio media elements.
    if (tag === 'audio') {
      check(el.getAttribute('src'));
    }

    // Embedded media plugin tags.
    if (tag === 'embed') {
      check(el.getAttribute('src'));
    }

    // External object elements.
    if (tag === 'object') {
      check(el.getAttribute('data'));
    }

    // Inline style attributes on elements.
    if (el.hasAttribute('style')) {
      const urls = cssThirdParty(el.getAttribute('style') || '', siteHost);
      for (const u of urls) requests.push(u);
    }
  });

  return requests;
}

/* Returns all third-party URLs found inside CSS url and @import declarations. */
export function cssThirdParty(css, siteHost = new URL(SITE).hostname) {
  if (!css || typeof css !== 'string') return [];
  const out = [];
  const matches = css.matchAll(CSS_URL_PATTERN);
  for (const m of matches) {
    const raw = m[1] ?? m[2] ?? m[3] ?? m[4] ?? m[5];
    if (raw && isThirdParty(raw, siteHost)) {
      out.push(raw);
    }
  }
  return out;
}

/* Counts whole-phrase matches in text ignoring case and bounded by non-word characters. */
export function mentions(text, phrase) {
  if (!text || !phrase || typeof text !== 'string' || typeof phrase !== 'string') return 0;
  const escaped = phrase
    .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    .replace(/\s+/g, '\\s+');
  const re = new RegExp(`(?<![\\p{L}\\p{N}_])${escaped}(?![\\p{L}\\p{N}_])`, 'giu');
  const matches = text.match(re);
  return matches ? matches.length : 0;
}

/* Collects all string values at any depth from an object or array. */
function collectStrings(node, out = []) {
  if (typeof node === 'string') {
    out.push(node);
  } else if (Array.isArray(node)) {
    for (const item of node) collectStrings(item, out);
  } else if (node && typeof node === 'object') {
    for (const key of Object.keys(node)) {
      collectStrings(node[key], out);
    }
  }
  return out;
}

/* Recursively collects comment node values from a DOM subtree. */
function collectComments(node, out = []) {
  if (!node) return out;
  if (node.nodeType === 8) {
    if (node.nodeValue) out.push(node.nodeValue);
    return out;
  }
  if (node.childNodes) {
    for (const child of node.childNodes) {
      collectComments(child, out);
    }
  }
  return out;
}

/* Returns all readable text, metadata content, labels, comments, and structured data. */
export function pageText(html) {
  if (!html || typeof html !== 'string') return '';
  const doc = parse(html);
  if (!doc) return '';

  const pieces = [];

  // Page title elements.
  for (const el of doc.querySelectorAll('title')) {
    const text = el.textContent;
    if (text) pieces.push(text);
  }

  // Meta description, Open Graph, and Twitter metadata.
  for (const el of doc.querySelectorAll('meta')) {
    const name = (el.getAttribute('name') || '').toLowerCase();
    const prop = (el.getAttribute('property') || '').toLowerCase();
    if (name === 'description' || prop.startsWith('og:') || name.startsWith('twitter:')) {
      const content = el.getAttribute('content');
      if (content) pieces.push(content);
    }
  }

  // Visible body text and noscript fallback blocks.
  const body = doc.querySelector('body') || doc.documentElement || doc;
  const mainContent = textOf(body);
  if (mainContent) pieces.push(mainContent);

  for (const el of doc.querySelectorAll('noscript')) {
    const text = el.textContent;
    if (text) pieces.push(text);
  }

  // Attribute values that present text to readers.
  walkElements(doc, (el) => {
    for (const attr of ['alt', 'title', 'aria-label', 'placeholder']) {
      if (el.hasAttribute(attr)) {
        const val = el.getAttribute(attr);
        if (val) pieces.push(val);
      }
    }
  });

  // String values in structured data blocks.
  for (const script of doc.querySelectorAll('script')) {
    const rawType = script.getAttribute('type');
    if (rawType && rawType.trim().toLowerCase() === 'application/ld+json') {
      const raw = script.textContent ?? '';
      try {
        const parsed = JSON.parse(raw);
        collectStrings(parsed, pieces);
      } catch {
        pieces.push(raw);
      }
    }
  }

  // HTML comments anywhere in the document.
  collectComments(doc, pieces);

  return pieces.join('\n');
}

/* Determines whether an element represents a card linking to the blog case study. */
function isPage08Card(startEl) {
  let curr = startEl;
  let container = null;
  while (curr && curr.nodeType === 1) {
    const tag = (curr.tagName || '').toLowerCase();
    if (tag === 'a' || tag === 'article' || tag === 'li') {
      container = curr;
      break;
    }
    curr = curr.parentElement;
  }
  if (!container) return false;

  const anchors = [];
  if ((container.tagName || '').toLowerCase() === 'a') {
    anchors.push(container);
  }
  if (container.querySelectorAll) {
    for (const a of container.querySelectorAll('a')) {
      anchors.push(a);
    }
  }

  for (const a of anchors) {
    const href = a.getAttribute('href');
    if (href) {
      try {
        const u = new URL(href, 'https://placeholder.invalid/');
        // Only a relative, root-relative or same-site link counts, and only to that exact file.
        const onThisSite = u.origin === 'https://placeholder.invalid' || u.origin === new URL(SITE).origin;
        if (onThisSite && /(?:^|\/)08-case-study-tecadvance-blog\.html$/.test(u.pathname)) {
          return true;
        }
      } catch {}
    }
  }
  return false;
}

/* Recursively collects comment nodes that are outside the body element. */
function collectCommentsOutsideBody(root, body, out = []) {
  if (!root) return out;
  if (root.nodeType === 8) {
    out.push(root);
    return out;
  }
  if (root.nodeType === 1 && root === body) {
    return out;
  }
  if (root.childNodes) {
    for (const child of root.childNodes) {
      collectCommentsOutsideBody(child, body, out);
    }
  }
  return out;
}

/* Checks that employer mentions do not exceed baseline counts or appear outside cards. */
export function checkTecadvance(slug, built, baseline) {
  if (baseline !== null) {
    const n = mentions(pageText(built), 'Tecadvance');
    const b = mentions(pageText(baseline), 'Tecadvance');
    if (n > b) {
      return [`Tecadvance: ${n} mentions, today ${b}`];
    }
    return [];
  }

  const problems = [];
  const doc = parse(built);
  if (!doc) return problems;
  const body = doc.querySelector('body');

  // Title elements in the page head.
  for (const el of doc.querySelectorAll('title')) {
    const text = el.textContent || '';
    for (let i = 0; i < mentions(text, 'Tecadvance'); i++) {
      problems.push('Tecadvance in the page head or structured data');
    }
  }

  // Metadata description and social tags.
  for (const el of doc.querySelectorAll('meta')) {
    const name = (el.getAttribute('name') || '').toLowerCase();
    const prop = (el.getAttribute('property') || '').toLowerCase();
    if (name === 'description' || prop.startsWith('og:') || name.startsWith('twitter:')) {
      const content = el.getAttribute('content') || '';
      for (let i = 0; i < mentions(content, 'Tecadvance'); i++) {
        problems.push('Tecadvance in the page head or structured data');
      }
    }
  }

  // Structured data string entries.
  for (const script of doc.querySelectorAll('script')) {
    const rawType = script.getAttribute('type');
    if (rawType && rawType.trim().toLowerCase() === 'application/ld+json') {
      const raw = script.textContent ?? '';
      try {
        const parsed = JSON.parse(raw);
        const strings = [];
        collectStrings(parsed, strings);
        for (const s of strings) {
          for (let i = 0; i < mentions(s, 'Tecadvance'); i++) {
            problems.push('Tecadvance in the page head or structured data');
          }
        }
      } catch {
        for (let i = 0; i < mentions(raw, 'Tecadvance'); i++) {
          problems.push('Tecadvance in the page head or structured data');
        }
      }
    }
  }

  // HTML comments located outside the body element.
  const commentsOutside = collectCommentsOutsideBody(doc, body);
  for (const c of commentsOutside) {
    const text = c.nodeValue || '';
    for (let i = 0; i < mentions(text, 'Tecadvance'); i++) {
      problems.push('Tecadvance in the page head or structured data');
    }
  }

  // Content, attributes, and comments located inside the body element.
  if (body) {
    /* Inspects body element nodes, text nodes, and comment nodes for employer mentions. */
    const checkBodyNode = (node) => {
      if (!node) return;
      if (node.nodeType === 1) {
        const tag = (node.tagName || '').toLowerCase();
        if (tag === 'script' || tag === 'style' || tag === 'template') {
          return;
        }
        for (const attr of ['alt', 'title', 'aria-label', 'placeholder']) {
          if (node.hasAttribute(attr)) {
            const val = node.getAttribute(attr) || '';
            if (mentions(val, 'Tecadvance') > 0) {
              if (!isPage08Card(node)) {
                const trimmed = val.trim().slice(0, 80);
                problems.push(`Tecadvance outside a card that links to page 08: "${trimmed}"`);
              }
            }
          }
        }
        for (const child of node.childNodes) {
          checkBodyNode(child);
        }
        return;
      }

      if (node.nodeType === 3) {
        const val = node.nodeValue || '';
        if (mentions(val, 'Tecadvance') > 0) {
          const parent = node.parentElement;
          if (!isPage08Card(parent)) {
            const trimmed = val.trim().slice(0, 80);
            problems.push(`Tecadvance outside a card that links to page 08: "${trimmed}"`);
          }
        }
        return;
      }

      if (node.nodeType === 8) {
        const val = node.nodeValue || '';
        if (mentions(val, 'Tecadvance') > 0) {
          const parent = node.parentElement;
          if (!isPage08Card(parent)) {
            const trimmed = val.trim().slice(0, 80);
            problems.push(`Tecadvance outside a card that links to page 08: "${trimmed}"`);
          }
        }
        return;
      }
    };

    checkBodyNode(body);
  }

  return problems;
}

/* Reads the deny list file and returns line-numbered phrase entries. */
export function readDenyList(file) {
  const content = readFileSync(file, 'utf8');
  const lines = content.split(/\r?\n/);
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim();
    if (trimmed === '' || trimmed.startsWith('#')) {
      continue;
    }
    out.push({ line: i + 1, phrase: trimmed });
  }
  return out;
}

/* Reports any deny list phrase occurring more times on built than baseline. */
export function checkDenyList(slug, built, baseline, list) {
  const builtText = pageText(built);
  const baselineText = baseline === null ? null : pageText(baseline);
  const problems = [];
  for (const { line, phrase } of list) {
    const n = mentions(builtText, phrase);
    const b = baselineText === null ? 0 : mentions(baselineText, phrase);
    if (n > b) {
      problems.push(`deny-list line ${line}: ${n} mentions, today ${b}`);
    }
  }
  return problems;
}

/* Parses command-line arguments and returns option values or null on error. */
function parseArgs(argv) {
  let dist = 'dist';
  let deny = null;
  let baseline = 'main';

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--dist' || arg === '--deny' || arg === '--baseline') {
      i += 1;
      if (i >= argv.length || argv[i].startsWith('--')) {
        return null;
      }
      if (arg === '--dist') dist = argv[i];
      else if (arg === '--deny') deny = argv[i];
      else if (arg === '--baseline') baseline = argv[i];
    } else {
      return null;
    }
  }

  return { dist, deny, baseline };
}

/* Runs the privacy and names gate across built pages and stylesheets. */
function main() {
  const parsed = parseArgs(process.argv.slice(2));
  if (!parsed) {
    console.log('usage: node scripts/gates/privacy-names.mjs [--dist <dir>] [--deny <file>] [--baseline <ref>]');
    process.exitCode = 1;
    return;
  }

  const { dist: distDir, baseline: baselineRef } = parsed;
  const envDeny = process.env.PORTFOLIO_DENY_FILE ? process.env.PORTFOLIO_DENY_FILE.trim() : null;
  const denyFile = parsed.deny || (envDeny !== '' ? envDeny : null);

  // Discover and sort all built HTML pages and CSS stylesheets.
  const entries = existsSync(distDir) ? readdirSync(distDir, { recursive: true }) : [];
  const htmlFiles = [];
  const cssFiles = [];
  for (const entry of entries) {
    const normalized = (typeof entry === 'string' ? entry : entry.name).replaceAll('\\', '/');
    const fullPath = join(distDir, normalized);
    try {
      if (statSync(fullPath).isFile()) {
        if (normalized.endsWith('.html')) {
          htmlFiles.push(normalized);
        } else if (normalized.endsWith('.css')) {
          cssFiles.push(normalized);
        }
      }
    } catch {}
  }
  htmlFiles.sort();
  cssFiles.sort();

  // A build folder with no pages is a failure, never an empty pass.
  if (htmlFiles.length === 0) {
    console.log(`FAIL dist: no built pages in ${distDir}`);
    process.exitCode = 1;
    return;
  }

  // Read all page contents once for use across gate checks.
  const pageContents = new Map();
  for (const rel of htmlFiles) {
    pageContents.set(rel, readFileSync(join(distDir, rel), 'utf8'));
  }

  // Check third-party requests in pages and stylesheets.
  let privacyProblems = 0;
  for (const rel of htmlFiles) {
    const label = rel.slice(0, -'.html'.length);
    const html = pageContents.get(rel);
    const urls = thirdPartyRequests(html);
    for (const url of urls) {
      console.log(`FAIL ${label}: third-party request ${url}`);
      privacyProblems += 1;
    }
  }
  for (const rel of cssFiles) {
    const label = rel;
    const css = readFileSync(join(distDir, rel), 'utf8');
    const urls = cssThirdParty(css);
    for (const url of urls) {
      console.log(`FAIL ${label}: third-party request ${url}`);
      privacyProblems += 1;
    }
  }
  console.log(`privacy: ${privacyProblems} third-party requests`);

  // Check employer mentions against the git baseline.
  let tecadvanceProblems = 0;
  const baselineCache = new Map();
  for (const rel of htmlFiles) {
    let baselineContent = null;
    try {
      baselineContent = gitShow(baselineRef, rel);
    } catch {
      baselineContent = null;
    }
    baselineCache.set(rel, baselineContent);

    const label = rel.slice(0, -'.html'.length);
    const html = pageContents.get(rel);
    const problems = checkTecadvance(label, html, baselineContent);
    for (const p of problems) {
      console.log(`FAIL ${label}: ${p}`);
      tecadvanceProblems += 1;
    }
  }
  console.log(`tecadvance: ${tecadvanceProblems} problems`);

  // Check client and employer deny list names.
  let namesProblems = 0;
  if (!denyFile) {
    console.log('SKIPPED names: no deny file');
  } else {
    let list = null;
    try {
      list = readDenyList(denyFile);
    } catch {
      console.log(`FAIL names: cannot read deny file ${denyFile}`);
      namesProblems += 1;
    }

    if (list) {
      for (const rel of htmlFiles) {
        const label = rel.slice(0, -'.html'.length);
        const html = pageContents.get(rel);
        const baselineContent = baselineCache.get(rel);
        const problems = checkDenyList(label, html, baselineContent, list);
        for (const p of problems) {
          console.log(`FAIL ${label}: ${p}`);
          namesProblems += 1;
        }
      }
      console.log(`names: ${namesProblems} problems`);
    }
  }

  // Terminate with failure when any gate finds a problem.
  process.exitCode = (privacyProblems > 0 || tecadvanceProblems > 0 || namesProblems > 0) ? 1 : 0;
}

/* Runs the gate only when this file is the command, never when a test imports it. */
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) main();
