/*
Program name : ported-text.mjs
Description  : Gate 1: each ported page's main text matches today's, word for word.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-22

History
Date          Description                       Programmer name
2026-11-22    Initial Implementation            EPPE
2026-11-28    Extend agreed port differences    EPPE
2026-12-04    Apply agreed corrections          EPPE
*/

import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { HINT_LIVE, HINT_BUILT, BOOKING_LABEL_LIVE, BOOKING_LABEL_BUILT, DATED_LINE, CONTACT_INTRO, AGREED_BLOCKS, CORRECTIONS } from '../../src/site/agreed.mjs';
import { PORTED_PAGES } from '../../src/site/pages.mjs';
import { parse, textOf, gitShow } from './lib.mjs';

/* Normalizes booking button labels inside Cal.com links on the live baseline DOM. */
function normalizeLiveBookingLabels(root) {
  for (const link of root.querySelectorAll('a[href*="cal.com"]')) {
    /* Recursively replaces the live booking label inside text nodes of this anchor. */
    function walk(node) {
      if (!node) return;
      if (node.nodeType === 3) {
        if (node.nodeValue && node.nodeValue.includes(BOOKING_LABEL_LIVE)) {
          node.nodeValue = node.nodeValue.replaceAll(BOOKING_LABEL_LIVE, BOOKING_LABEL_BUILT);
        }
        return;
      }
      for (const child of node.childNodes) walk(child);
    }
    walk(link);
  }
}

/* Computes the first-difference description between two strings. */
function diffText(a, b) {
  const minLen = Math.min(a.length, b.length);
  let n = minLen;
  for (let i = 0; i < minLen; i++) {
    if (a[i] !== b[i]) {
      n = i;
      break;
    }
  }
  const aSlice = a.slice(Math.max(0, n - 20), n + 40);
  const bSlice = b.slice(Math.max(0, n - 20), n + 40);
  return `first difference at ${n}: live «${aSlice}» built «${bSlice}»`;
}

/* Compares the main text of a live page and a built page, allowing agreed differences. */
export function compareMain(liveHtml, builtHtml, slug, ctx) {
  const problems = [];

  // 1. Parse both pages and verify <main> exists in each.
  const liveDoc = parse(liveHtml);
  const builtDoc = parse(builtHtml);
  const liveMain = liveDoc.querySelector('main');
  const builtMain = builtDoc.querySelector('main');

  if (!liveMain || !builtMain) {
    if (!liveMain) problems.push('no <main> in the live page');
    if (!builtMain) problems.push('no <main> in the built page');
    return { ok: false, detail: problems.join('; ') };
  }

  // 2. Check every element inside built <main> carrying data-agreed.
  const agreedElements = builtMain.querySelectorAll('[data-agreed]');
  for (const el of agreedElements) {
    const id = el.getAttribute('data-agreed');
    if (!Object.hasOwn(AGREED_BLOCKS, id)) {
      problems.push(`unknown agreed block "${id}"`);
    } else if (AGREED_BLOCKS[id] !== slug) {
      problems.push(`agreed block "${id}" belongs on ${AGREED_BLOCKS[id]}, not ${slug}`);
    }
  }

  // 3. For every agreed block belonging on this page, verify presence and content.
  for (const [id, page] of Object.entries(AGREED_BLOCKS)) {
    if (page !== slug) continue;
    const matching = [];
    for (const el of agreedElements) {
      if (el.getAttribute('data-agreed') === id) matching.push(el);
    }
    if (matching.length === 0) {
      problems.push(`${slug} lacks agreed block "${id}"`);
    } else if (matching.length > 1) {
      problems.push(`agreed block "${id}" appears ${matching.length} times`);
    } else {
      const thatElement = matching[0];
      if (id === 'page-11-dated-line') {
        const expected = DATED_LINE;
        const actual = textOf(thatElement);
        if (actual !== expected) {
          problems.push(`agreed block "${id}" differs from the agreed words: ${diffText(expected, actual)}`);
        }
      } else if (id === 'contact-intro') {
        const expected = CONTACT_INTRO;
        const actual = textOf(thatElement);
        if (actual !== expected) {
          problems.push(`agreed block "${id}" differs from the agreed words: ${diffText(expected, actual)}`);
        }
      } else if (id === 'where-i-started') {
        if (!ctx || !ctx.homeHtml) {
          problems.push('no homeHtml given, cannot check "where-i-started"');
        } else {
          const homeDoc = parse(ctx.homeHtml);
          const firstYear = homeDoc.querySelector('#first-year');
          const workList = firstYear ? firstYear.nextElementSibling : null;
          const hasWorkListClass = Boolean(workList && workList.classList && workList.classList.contains('work-list'));
          if (!firstYear || !workList || !hasWorkListClass) {
            problems.push("today's Home has no #first-year followed by .work-list");
          } else {
            const expected = `${textOf(firstYear)} ${textOf(workList)}`.replace(/\s+/g, ' ').trim();
            const actual = textOf(thatElement);
            if (actual !== expected) {
              problems.push(`agreed block "${id}" differs from the agreed words: ${diffText(expected, actual)}`);
            }
          }
        }
      } else {
        // An id with no agreed words fails closed, so a new block is never stripped unread.
        problems.push(`no agreed words defined for "${id}"`);
      }
    }
  }

  // 4. Compare normalized main text, accounting for stripped closing-cta, Contact intro, and booking wording.
  for (const cta of liveMain.querySelectorAll('section.closing-cta')) {
    cta.remove();
  }
  if (slug === '07-contact') {
    const liveSupport = liveMain.querySelector('p.hero-support');
    if (liveSupport) liveSupport.remove();
  }
  normalizeLiveBookingLabels(liveMain);
  let liveText = textOf(liveMain).replaceAll(HINT_LIVE, HINT_BUILT);
  // Agreed corrections: a wording that is not on main exactly once fails, so none goes stale.
  for (const [before, after] of ctx?.corrections?.[slug] ?? []) {
    const found = liveText.split(before).length - 1;
    if (found === 1) liveText = liveText.replace(before, () => after);
    else problems.push(`correction «${before.slice(0, 40)}» found ${found} times on main`);
  }
  const builtText = textOf(builtMain, { stripAgreed: true });
  if (liveText !== builtText) {
    problems.push(diffText(liveText, builtText));
  }

  return {
    ok: problems.length === 0,
    detail: problems.join('; '),
  };
}

/* Parses command-line arguments for the ported-text gate. */
function parseArgs(argv) {
  let dist = 'dist';
  let baseline = 'main';
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--dist') {
      i += 1;
      if (i >= argv.length || argv[i].startsWith('--')) return null;
      dist = argv[i];
    } else if (arg === '--baseline') {
      i += 1;
      if (i >= argv.length || argv[i].startsWith('--')) return null;
      baseline = argv[i];
    } else {
      return null;
    }
  }
  return { dist, baseline };
}

/* Runs the ported-text gate across all ported pages. */
function main() {
  const parsed = parseArgs(process.argv.slice(2));
  if (!parsed) {
    console.log('usage: node scripts/gates/ported-text.mjs [--dist <dir>] [--baseline <ref>]');
    process.exitCode = 1;
    return;
  }
  const { dist, baseline } = parsed;

  let homeHtml;
  try {
    homeHtml = gitShow(baseline, 'index.html');
  } catch {
    homeHtml = undefined;
  }

  let failed = 0;
  for (const slug of PORTED_PAGES) {
    const builtPath = join(dist, `${slug}.html`);
    if (!existsSync(builtPath)) {
      failed += 1;
      console.log(`FAIL ${slug}: no built page at ${builtPath}`);
      continue;
    }

    let live;
    try {
      live = gitShow(baseline, `${slug}.html`);
    } catch {
      failed += 1;
      console.log(`FAIL ${slug}: cannot read ${baseline}:${slug}.html`);
      continue;
    }

    const built = readFileSync(builtPath, 'utf8');
    const result = compareMain(live, built, slug, { homeHtml, corrections: CORRECTIONS });
    if (result.ok) {
      console.log(`PASS ${slug}`);
    } else {
      failed += 1;
      console.log(`FAIL ${slug}: ${result.detail}`);
    }
  }

  console.log(`ported-text: ${PORTED_PAGES.length} checked, ${failed} failed`);
  process.exitCode = failed ? 1 : 0;
}

/* Runs the gate only when this file is the command, never when a test imports it. */
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) main();
