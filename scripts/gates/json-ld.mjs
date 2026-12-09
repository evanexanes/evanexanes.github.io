/*
Program name : json-ld.mjs
Description  : Gate 4: checks the JSON-LD structured data of every built page.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-26

History
Date          Description                       Programmer name
2026-11-26    Initial Implementation            EPPE
2026-11-26    FAQPage needs questions           EPPE
2026-11-28    Services Service and Offer      EPPE
2026-12-10    Require FAQPage except privacy  EPPE
2026-12-10    Require BlogPosting on blog     EPPE
*/

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse, mainText } from './lib.mjs';
import { SITE, OLD_ORIGIN } from '../../src/site/address.mjs';
import { SITEMAP_PAGES } from '../../src/site/pages.mjs';

/* Strips known schema prefixes from a type name. */
function stripSchemaPrefix(typeStr) {
  return typeStr
    .replace(/^https?:\/\/schema\.org\//, '')
    .replace(/^schema:/, '');
}

/* Returns stripped type names from an object's @type property. */
function nodeTypes(node) {
  if (!node || typeof node !== 'object' || !Object.hasOwn(node, '@type')) return [];
  const raw = node['@type'];
  if (typeof raw === 'string') return [stripSchemaPrefix(raw)];
  if (Array.isArray(raw)) {
    return raw.filter((t) => typeof t === 'string').map(stripSchemaPrefix);
  }
  return [];
}

/* Recursively finds all nodes matching a specific type name. */
function findNodesOfType(node, typeName, out = []) {
  if (!node || typeof node !== 'object') return out;
  if (Array.isArray(node)) {
    for (const item of node) findNodesOfType(item, typeName, out);
    return out;
  }
  if (nodeTypes(node).includes(typeName)) {
    out.push(node);
  }
  for (const key of Object.keys(node)) {
    findNodesOfType(node[key], typeName, out);
  }
  return out;
}

/* Collects all @id strings from Person nodes anywhere in the blocks. */
function collectPersonIds(node, ids = new Set()) {
  if (!node || typeof node !== 'object') return ids;
  if (Array.isArray(node)) {
    for (const item of node) collectPersonIds(item, ids);
    return ids;
  }
  if (nodeTypes(node).includes('Person') && typeof node['@id'] === 'string') {
    ids.add(node['@id']);
  }
  for (const key of Object.keys(node)) {
    collectPersonIds(node[key], ids);
  }
  return ids;
}

/* Finds forbidden review and rating property keys at any depth. */
function findForbiddenKeys(node, out = []) {
  if (!node || typeof node !== 'object') return out;
  if (Array.isArray(node)) {
    for (const item of node) findForbiddenKeys(item, out);
    return out;
  }
  for (const key of Object.keys(node)) {
    if (key === 'review' || key === 'reviews' || key === 'aggregateRating') {
      out.push(key);
    }
    findForbiddenKeys(node[key], out);
  }
  return out;
}

/* Collects all string values at any depth from arrays and object values. */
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

/* Normalizes markup and punctuation whitespace for visibility checks. */
function squash(s) {
  return String(s)
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/\s+([,.;:!?\)\]])/g, '$1')
    .replace(/([(\[])\s+/g, '$1')
    .trim();
}

/* Parses HTML and extracts parsed JSON-LD blocks in document order. */
export function jsonLdBlocks(html) {
  const doc = parse(html);
  const scripts = doc.querySelectorAll('script');
  const blocks = [];
  let blockIndex = 0;
  for (const script of scripts) {
    const rawType = script.getAttribute('type');
    if (!rawType || rawType.trim().toLowerCase() !== 'application/ld+json') {
      continue;
    }
    blockIndex += 1;
    const text = script.textContent ?? '';
    try {
      blocks.push(JSON.parse(text));
    } catch (err) {
      throw new Error(`json-ld parse: block ${blockIndex}: ${err.message}`);
    }
  }
  return blocks;
}

/* Collects all stripped @type values found at any depth. */
export function typesIn(node) {
  const types = new Set();

  /* Recursively walks nodes and arrays to find all type values. */
  function walk(val) {
    if (!val || typeof val !== 'object') return;
    if (Array.isArray(val)) {
      for (const item of val) walk(item);
      return;
    }
    if (Object.hasOwn(val, '@type')) {
      const rawType = val['@type'];
      if (typeof rawType === 'string') {
        types.add(stripSchemaPrefix(rawType));
      } else if (Array.isArray(rawType)) {
        for (const item of rawType) {
          if (typeof item === 'string') {
            types.add(stripSchemaPrefix(item));
          }
        }
      }
    }
    for (const key of Object.keys(val)) {
      walk(val[key]);
    }
  }

  walk(node);
  return types;
}

/* Lists every structured-data problem on one page; an empty list means it passes. It never throws. */
export function checkJsonLd(slug, html, site = SITE) {
  let blocks;
  try {
    blocks = jsonLdBlocks(html);
  } catch (err) {
    return [err.message];
  }

  const problems = [];
  const allTypes = typesIn(blocks);

  // No review or rating claims, as a type, a subtype or a property.
  const sortedTypes = [...allTypes].sort();
  for (const type of sortedTypes) {
    if (type.endsWith('Review') || type.endsWith('AggregateRating')) {
      problems.push(`forbidden type "${type}"`);
    }
  }
  const forbiddenKeys = findForbiddenKeys(blocks);
  for (const key of forbiddenKeys) {
    problems.push(`forbidden property "${key}"`);
  }

  // Home needs both WebSite and Person.
  if (slug === 'index') {
    if (!allTypes.has('WebSite')) {
      problems.push('missing required type "WebSite"');
    }
    if (!allTypes.has('Person')) {
      problems.push('missing required type "Person"');
    }
  }

  // About needs a ProfilePage whose mainEntity is a Person.
  if (slug === '06-about') {
    const profilePages = findNodesOfType(blocks, 'ProfilePage');
    const personIds = collectPersonIds(blocks);
    const hasValidProfile = profilePages.some((page) => {
      const rawEntity = page.mainEntity;
      const entities = Array.isArray(rawEntity)
        ? rawEntity
        : (rawEntity && typeof rawEntity === 'object' ? [rawEntity] : []);
      return entities.some((ent) => {
        if (!ent || typeof ent !== 'object') return false;
        if (nodeTypes(ent).includes('Person')) return true;
        if (typeof ent['@id'] === 'string' && ent['@type'] === undefined) {
          return personIds.has(ent['@id']);
        }
        return false;
      });
    });
    if (!hasValidProfile) {
      problems.push('missing ProfilePage whose mainEntity is a Person');
    }
  }

  // Services needs a Service and an Offer at USD 600.
  if (slug === 'services') {
    if (!allTypes.has('Service')) {
      problems.push('missing required type "Service"');
    }
    const hasFixedOffer = findNodesOfType(blocks, 'Offer').some(
      (offer) => String(offer.price) === '600' && offer.priceCurrency === 'USD',
    );
    if (!hasFixedOffer) {
      problems.push('missing Offer with price 600 USD');
    }
  }

  // Blog posts need BlogPosting schema alongside FAQPage.
  if (slug.startsWith('blog/') && !allTypes.has('BlogPosting')) {
    problems.push('missing required type "BlogPosting"');
  }

  // Every page except Privacy needs a FAQPage.
  const faqPages = findNodesOfType(blocks, 'FAQPage');
  if (slug !== 'privacy' && faqPages.length === 0) {
    problems.push('missing required FAQPage');
  }

  // Every FAQPage needs named questions with non-empty answers visible in <main>.
  if (faqPages.length > 0) {
    let mainContent = '';
    let mainFailed = false;
    try {
      mainContent = mainText(html);
    } catch {
      problems.push('page has no <main> element');
      mainFailed = true;
    }

    const squashedMain = mainFailed ? '' : squash(mainContent);

    for (const faqPage of faqPages) {
      const rawQuestions = faqPage.mainEntity;
      const questions = Array.isArray(rawQuestions)
        ? rawQuestions
        : (rawQuestions && typeof rawQuestions === 'object' ? [rawQuestions] : []);

      // An FAQPage with nothing in it is not a visible FAQ.
      if (questions.length === 0) {
        problems.push('FAQPage has no questions');
      }

      for (const q of questions) {
        if (!q || typeof q !== 'object') {
          problems.push('FAQPage has an entry that is not a question');
          continue;
        }

        const hasName = typeof q.name === 'string' && q.name.trim() !== '';
        const questionLabel = hasName ? `question "${q.name}"` : 'a question with no name';

        if (!hasName) {
          problems.push('question has no name');
        } else if (!mainFailed) {
          if (!squashedMain.includes(squash(q.name))) {
            problems.push(`question "${q.name}" is not visible on page`);
          }
        }

        const rawAnswers = q.acceptedAnswer;
        const answers = Array.isArray(rawAnswers)
          ? rawAnswers
          : (rawAnswers && typeof rawAnswers === 'object' ? [rawAnswers] : []);

        if (answers.length === 0) {
          problems.push(`${questionLabel} has no answer`);
        } else {
          for (const ans of answers) {
            if (!ans || typeof ans !== 'object' || typeof ans.text !== 'string' || ans.text.trim() === '') {
              problems.push(`${questionLabel} has an answer with no text`);
            } else if (!mainFailed) {
              if (!squashedMain.includes(squash(ans.text))) {
                problems.push(`answer "${ans.text}" is not visible on page`);
              }
            }
          }
        }
      }
    }
  }

  // Every address of the site's own must be at the site's origin.
  const origin = new URL(site).origin;
  const rawHosts = [
    new URL(site).hostname.toLowerCase().replace(/^www\./, ''),
    new URL(OLD_ORIGIN).hostname.toLowerCase().replace(/^www\./, ''),
    'evanexanes.com',
  ];
  const hosts = [...new Set(rawHosts)].sort((a, b) => b.length - a.length);
  const hostsPattern = hosts.map((h) => h.replaceAll('.', '\\.')).join('|');
  const siteUrlRegex = new RegExp(`(?:https?:)?//(?:www\\.)?(?:${hostsPattern})(?![a-zA-Z0-9-]|\\.[a-zA-Z0-9])`, 'gi');

  const allStrings = collectStrings(blocks);
  for (const str of allStrings) {
    const matches = [...str.matchAll(siteUrlRegex)];
    if (matches.length > 0) {
      const hasBadMatch = matches.some((m) => m[0].toLowerCase() !== origin);
      if (hasBadMatch) {
        problems.push(`address "${str}" must be at origin ${origin}`);
      }
    }
  }

  return problems;
}

/* Reads --dist (default dist); returns null on any other option, so main prints the usage. */
function parseArgs(argv) {
  let dist = 'dist';
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--dist') {
      i += 1;
      if (i >= argv.length || argv[i].startsWith('--')) return null;
      dist = argv[i];
    } else {
      return null;
    }
  }
  return { dist };
}

/* Runs the JSON-LD gate across all built pages in the dist folder. */
function main() {
  const parsed = parseArgs(process.argv.slice(2));
  if (!parsed) {
    console.log('usage: node scripts/gates/json-ld.mjs [--dist <dir>]');
    process.exitCode = 1;
    return;
  }
  const { dist } = parsed;

  const entries = existsSync(dist) ? readdirSync(dist, { recursive: true }) : [];
  const htmlFiles = [];
  for (const entry of entries) {
    const normalized = (typeof entry === 'string' ? entry : entry.name).replaceAll('\\', '/');
    if (normalized.endsWith('.html')) {
      const fullPath = join(dist, normalized);
      try {
        if (statSync(fullPath).isFile()) {
          htmlFiles.push(normalized);
        }
      } catch {}
    }
  }
  htmlFiles.sort();

  let totalProblems = 0;

  for (const rel of htmlFiles) {
    const slug = rel.slice(0, -'.html'.length);
    const content = readFileSync(join(dist, rel), 'utf8');
    const problems = checkJsonLd(slug, content);
    if (problems.length === 0) {
      console.log(`PASS ${slug}`);
    } else {
      for (const p of problems) {
        console.log(`FAIL ${slug}: ${p}`);
      }
      totalProblems += problems.length;
    }
  }

  const existingSet = new Set(htmlFiles);
  for (const slug of SITEMAP_PAGES) {
    const expectedRel = `${slug}.html`;
    if (!existingSet.has(expectedRel)) {
      const expectedPath = join(dist, expectedRel);
      console.log(`FAIL ${slug}: no built page at ${expectedPath}`);
      totalProblems += 1;
    }
  }

  console.log(`json-ld: ${htmlFiles.length} pages, ${totalProblems} problems`);
  process.exitCode = totalProblems > 0 ? 1 : 0;
}

/* Runs the gate only when this file is the command, never when a test imports it. */
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) main();
