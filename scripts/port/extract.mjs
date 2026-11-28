/*
Program name : extract.mjs
Description  : Port script: lifts each page's main and head data from main.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-22

History
Date          Description                       Programmer name
2026-11-22    Initial Implementation            EPPE
2026-11-22    Rewrite origin to SITE            EPPE
2026-11-28    Extend agreed port differences    EPPE
2026-11-28    Export EXTRACT_SLUGS for port     EPPE
*/

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE } from '../../src/site/address.mjs';
import { HINT_LIVE, HINT_BUILT, BOOKING_LABEL_LIVE, BOOKING_LABEL_BUILT, DATED_LINE, CONTACT_INTRO } from '../../src/site/agreed.mjs';
import { PORTED_PAGES } from '../../src/site/pages.mjs';
import { parse, gitShow } from '../gates/lib.mjs';

/* Slugs backed by main for extraction; excludes new Plan 2 Astro-only pages. */
export const EXTRACT_SLUGS = ['index', ...PORTED_PAGES];

/* Standard meta tag names managed by layout. */
const EXCLUDED_NAMES = new Set(['viewport', 'description', 'twitter:card']);

/* Open Graph properties managed by layout. */
const EXCLUDED_PROPERTIES = new Set([
  'og:type',
  'og:site_name',
  'og:title',
  'og:description',
  'og:url',
  'og:locale',
]);

/* Removes booking calendar attributes from an element and its descendants. */
function removeCalAttributes(root) {
  if (root.removeAttribute) {
    root.removeAttribute('data-cal-link');
    root.removeAttribute('data-cal-namespace');
    root.removeAttribute('data-cal-config');
  }
  const elements = root.querySelectorAll('[data-cal-link], [data-cal-namespace], [data-cal-config]');
  for (const el of elements) {
    el.removeAttribute('data-cal-link');
    el.removeAttribute('data-cal-namespace');
    el.removeAttribute('data-cal-config');
  }
}

/* Replaces the live booking hint and Cal.com link label with the built wording. */
function replaceBookingText(root) {
  /* Recursively walks child nodes, swapping the label only inside Cal.com anchors. */
  function walk(node, inCalLink) {
    if (!node) return;
    const isCal = inCalLink || (node.tagName && node.tagName.toLowerCase() === 'a'
      && (node.getAttribute('href') || '').includes('cal.com'));
    if (node.nodeType === 3) {
      let val = node.nodeValue || '';
      if (val.includes(HINT_LIVE)) {
        val = val.replaceAll(HINT_LIVE, HINT_BUILT);
      }
      if (isCal && val.includes(BOOKING_LABEL_LIVE)) {
        val = val.replaceAll(BOOKING_LABEL_LIVE, BOOKING_LABEL_BUILT);
      }
      if (val !== node.nodeValue) {
        node.nodeValue = val;
      }
      return;
    }
    for (const child of node.childNodes) {
      walk(child, isCal);
    }
  }
  walk(root, false);
}

/* Changes an element's tag name while preserving attributes and children. */
function changeTagName(element, newTagName) {
  const doc = element.ownerDocument;
  const newEl = doc.createElement(newTagName);
  for (const name of element.getAttributeNames()) {
    newEl.setAttribute(name, element.getAttribute(name));
  }
  while (element.firstChild) {
    newEl.appendChild(element.firstChild);
  }
  if (element.parentNode) {
    element.parentNode.replaceChild(newEl, element);
  }
  return newEl;
}

/* Extracts the inner HTML of the page's main element. */
export function extractMain(html) {
  const doc = parse(html);
  const main = doc.querySelector('main');
  if (!main) {
    throw new Error('no <main> element');
  }
  return main.innerHTML;
}

/* Extracts metadata, Open Graph tags, extra tags, and structured data. */
export function extractMeta(html) {
  const doc = parse(html);
  const head = doc.querySelector('head') || doc.head;

  // 1. Extract title text from head.
  const titleEl = head ? head.querySelector('title') : null;
  const title = titleEl && titleEl.textContent ? titleEl.textContent.trim() : '';

  // 2. Extract description and Open Graph properties.
  const descEl = head ? head.querySelector('meta[name="description"]') : null;
  const description = descEl ? (descEl.getAttribute('content') || '') : '';

  const ogTitleEl = head ? head.querySelector('meta[property="og:title"]') : null;
  const ogTitle = ogTitleEl ? (ogTitleEl.getAttribute('content') || '') : '';

  const ogDescEl = head ? head.querySelector('meta[property="og:description"]') : null;
  const ogDescription = ogDescEl ? (ogDescEl.getAttribute('content') || '') : '';

  const ogTypeEl = head ? head.querySelector('meta[property="og:type"]') : null;
  const ogType = ogTypeEl ? (ogTypeEl.getAttribute('content') || '') : '';

  // 3. Collect extra meta tags not managed by the layout.
  const extraMeta = [];
  if (head) {
    const metaElements = head.querySelectorAll('meta');
    for (const el of metaElements) {
      if (el.hasAttribute('charset')) continue;
      const name = (el.getAttribute('name') || '').toLowerCase();
      if (EXCLUDED_NAMES.has(name)) continue;
      const property = (el.getAttribute('property') || '').toLowerCase();
      if (EXCLUDED_PROPERTIES.has(property)) continue;
      extraMeta.push(el.outerHTML);
    }
  }

  // 4. Collect and rewrite JSON-LD structured data blocks across the document.
  const jsonLd = [];
  const scriptElements = doc.querySelectorAll('script[type="application/ld+json"]');
  for (const script of scriptElements) {
    const text = (script.textContent || '').trim();
    jsonLd.push(rewriteOrigin(text));
  }

  return {
    title,
    description,
    ogTitle,
    ogDescription,
    ogType,
    extraMeta,
    jsonLd,
  };
}

/* Rewrites today's GitHub Pages address, http or https, to the site's address: `to`,
   SITE by default. The repo link github.com/evanexanes/evanexanes.github.io is not an
   address of the site, so the pattern leaves it alone. */
export function rewriteOrigin(s, to = SITE) {
  return s.replace(/https?:\/\/evanexanes\.github\.io(?=[\/"'#?\s<]|$)/g, () => to);
}

/* Transforms main content according to the agreed porting rules for each page. */
export function transformMain(mainHtml, slug, ctx) {
  const doc = parse(`<html><head></head><body><main>${mainHtml}</main></body></html>`);
  const main = doc.querySelector('main');
  if (!main) {
    throw new Error('no <main> element');
  }

  // Step 1: remove booking calendar attributes.
  removeCalAttributes(main);

  // Step 2: replace booking hint and Cal.com booking label text in text nodes.
  replaceBookingText(main);

  // Step 3: index page cleanup (remove testimonials and first-year block).
  if (slug === 'index') {
    const testimonials = main.querySelector('section#testimonials');
    if (!testimonials) {
      throw new Error('missing section#testimonials');
    }
    const firstYear = main.querySelector('div#first-year');
    if (!firstYear) {
      throw new Error('missing div#first-year');
    }
    const workList = firstYear.nextElementSibling;
    if (!workList || !(workList.classList && workList.classList.contains('work-list')) || (workList.tagName || '').toLowerCase() !== 'div') {
      throw new Error('missing div.work-list after #first-year');
    }
    testimonials.remove();
    workList.remove();
    firstYear.remove();
  }

  // Step 4: about page agreed block insertion.
  if (slug === '06-about' && ctx?.homeMain) {
    const homeDoc = parse(`<html><head></head><body><main>${ctx.homeMain}</main></body></html>`);
    const homeMain = homeDoc.querySelector('main');
    const homeFirstYear = homeMain ? homeMain.querySelector('div#first-year') : null;
    if (!homeFirstYear) {
      throw new Error('missing div#first-year in homeMain');
    }
    const homeWorkList = homeFirstYear.nextElementSibling;
    if (!homeWorkList || !(homeWorkList.classList && homeWorkList.classList.contains('work-list')) || (homeWorkList.tagName || '').toLowerCase() !== 'div') {
      throw new Error('missing div.work-list after #first-year in homeMain');
    }
    const cloneFirstYear = homeFirstYear.cloneNode(true);
    const cloneWorkList = homeWorkList.cloneNode(true);

    const h3List = [];
    const h4List = [];
    for (const clone of [cloneFirstYear, cloneWorkList]) {
      if (clone.tagName && clone.tagName.toLowerCase() === 'h3') h3List.push(clone);
      if (clone.tagName && clone.tagName.toLowerCase() === 'h4') h4List.push(clone);
      h3List.push(...clone.querySelectorAll('h3'));
      h4List.push(...clone.querySelectorAll('h4'));
    }

    for (const el of h3List) {
      changeTagName(el, 'h2');
    }
    for (const el of h4List) {
      changeTagName(el, 'h3');
    }

    for (const clone of [cloneFirstYear, cloneWorkList]) {
      removeCalAttributes(clone);
      replaceBookingText(clone);
    }

    const closingCta = main.querySelector('section.closing-cta');
    if (!closingCta) {
      throw new Error('missing section.closing-cta');
    }

    // linkedom serialises the last-set attribute first, so set data-agreed before class to keep class first.
    const section = doc.createElement('section');
    section.setAttribute('data-agreed', 'where-i-started');
    section.className = 'section';

    const container = doc.createElement('div');
    container.className = 'container';
    container.appendChild(cloneFirstYear);
    container.appendChild(cloneWorkList);
    section.appendChild(container);

    closingCta.parentNode.insertBefore(section, closingCta);
  }

  // Step 5: strip old closing CTA panels on ported pages (replaced by shared PreFooter outside <main>).
  if (slug !== 'index') {
    for (const cta of main.querySelectorAll('section.closing-cta')) {
      cta.remove();
    }
  }

  // Step 6: Contact page agreed intro swap.
  if (slug === '07-contact') {
    const support = main.querySelector('p.hero-support');
    if (!support) {
      throw new Error('missing p.hero-support');
    }
    support.setAttribute('data-agreed', 'contact-intro');
    support.textContent = CONTACT_INTRO;
  }

  // Step 7: page 11 dated line insertion.
  if (slug === '11-case-study-seo') {
    const container = main.querySelector('section.case-header .container');
    if (!container) {
      throw new Error('missing section.case-header .container');
    }
    // linkedom serialises the last-set attribute first, so set data-agreed before class to keep class first.
    const p = doc.createElement('p');
    p.setAttribute('data-agreed', 'page-11-dated-line');
    p.className = 'dated-note';
    p.textContent = DATED_LINE;
    container.insertBefore(p, container.firstChild);
  }

  // Return serialized HTML with rewritten origin.
  return rewriteOrigin(main.innerHTML);
}

/* Extracts and transforms every page in the sitemap from git. */
export function run(opts = {}) {
  const baseline = opts.baseline || 'main';
  const outDir = opts.outDir || 'src/content/ported';

  // Ensure output directory exists.
  mkdirSync(outDir, { recursive: true });

  // Read Home page once to extract its main content for reference.
  const homeHtml = gitShow(baseline, 'index.html');
  const homeMain = extractMain(homeHtml);

  // Process each main-backed page in order.
  for (const slug of EXTRACT_SLUGS) {
    const html = gitShow(baseline, `${slug}.html`);
    const mainHtml = extractMain(html);
    const transformed = transformMain(mainHtml, slug, { homeMain });
    const meta = extractMeta(html);

    writeFileSync(join(outDir, `${slug}.html`), transformed);
    writeFileSync(join(outDir, `${slug}.json`), JSON.stringify(meta, null, 2) + '\n');
    console.log(`ported ${slug}`);
  }

  // Print summary of ported pages and written files.
  console.log(`port: ${EXTRACT_SLUGS.length} pages, ${EXTRACT_SLUGS.length * 2} files written to ${outDir}`);
}

/* Parses command-line arguments for the extract script. */
function parseArgs(argv) {
  let baseline = 'main';
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--baseline') {
      i += 1;
      if (i >= argv.length || argv[i].startsWith('--')) return null;
      baseline = argv[i];
    } else {
      return null;
    }
  }
  return { baseline };
}

/* Runs the extract process when invoked as a command-line script. */
function main() {
  const parsed = parseArgs(process.argv.slice(2));
  if (!parsed) {
    console.log('usage: node scripts/port/extract.mjs [--baseline <ref>]');
    process.exitCode = 1;
    return;
  }
  run({ baseline: parsed.baseline });
}

/* Runs the script only when invoked directly from the command line. */
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) main();
