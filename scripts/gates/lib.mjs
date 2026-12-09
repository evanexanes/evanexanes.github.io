/*
Program name : lib.mjs
Description  : Shared gate helpers: parse HTML, read its text, read files from git.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-22

History
Date          Description                       Programmer name
2026-11-22    Initial Implementation            EPPE
2026-12-06    Keep git stderr quiet             EPPE
2026-12-07    Squash for launch                 EPPE
2026-12-10    Normalize entity text in textOf EPPE
*/

import { execFileSync } from 'node:child_process';
import { parseHTML } from 'linkedom';

/* Parses an HTML string and returns the linkedom document. */
export function parse(html) {
  const { document } = parseHTML(html);
  return document;
}

/* Extracts and normalizes text from a DOM node and its descendants. */
export function textOf(root, opts = {}) {
  if (!root) return '';

  // If root itself is a text node, return its normalized text.
  if (root.nodeType === 3) {
    return (root.nodeValue || '').replace(/\s+/g, ' ').trim();
  }

  // If root is an element that should be skipped entirely:
  if (root.nodeType === 1) {
    const tag = (root.tagName || '').toLowerCase();
    if (tag === 'script' || tag === 'style' || tag === 'template' || tag === 'noscript') {
      return '';
    }
    if (opts?.stripAgreed && root.hasAttribute && root.hasAttribute('data-agreed')) {
      return '';
    }
    // Merge adjacent entity text nodes (e.g. &#x27;) before joining elements with spaces.
    if (root.normalize) root.normalize();
  }

  const pieces = [];

  /* Recursively walks child nodes to collect text. */
  function collect(node) {
    if (!node) return;
    if (node.nodeType === 3) {
      if (node.nodeValue) pieces.push(node.nodeValue);
      return;
    }
    if (node.nodeType === 8) {
      return;
    }
    if (node.nodeType === 1) {
      const tag = (node.tagName || '').toLowerCase();
      if (tag === 'script' || tag === 'style' || tag === 'template' || tag === 'noscript') {
        return;
      }
      if (opts?.stripAgreed && node.hasAttribute && node.hasAttribute('data-agreed')) {
        return;
      }
    }
    for (const child of node.childNodes) {
      collect(child);
    }
  }

  for (const child of root.childNodes) {
    collect(child);
  }

  return pieces.join(' ').replace(/\s+/g, ' ').trim();
}

/* Returns the normalized text of the page's <main> element. */
export function mainText(html, opts) {
  const doc = parse(html);
  const main = doc.querySelector('main');
  if (!main) {
    throw new Error('no <main> element');
  }
  return textOf(main, opts);
}

/* Reads the content of a file from git at the given ref. */
export function gitShow(ref, path) {
  // stderr is piped, so a page that is new on this branch throws quietly instead of printing git's "fatal" line.
  return execFileSync('git', ['show', `${ref}:${path}`], {
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
    stdio: ['ignore', 'pipe', 'pipe'],
  });
}
