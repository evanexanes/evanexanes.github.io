/*
Program name : blog-filter.test.mjs
Description  : Tests the client-side topic filter toggle on the Blog index page.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Window } from 'happy-dom';
import { initBlogFilter } from '../../src/scripts/blog-filter.js';

/* Creates a happy-dom document containing three topic buttons and three cards. */
function setup() {
  const win = new Window({ url: 'https://example.test/blog.html' });
  win.document.body.innerHTML = `
    <div>
      <button type="button" data-blog-filter="All" aria-pressed="true">All</button>
      <button type="button" data-blog-filter="Speed and UX" aria-pressed="false">Speed and UX</button>
      <button type="button" data-blog-filter="Technical SEO" aria-pressed="false">Technical SEO</button>
    </div>
    <div>
      <article data-blog-topic="Speed and UX"></article>
      <article data-blog-topic="Technical SEO"></article>
    </div>
  `;
  return win.document;
}

test('clicking a topic hides non-matching cards and updates aria-pressed, and All restores all cards', () => {
  const doc = setup();
  initBlogFilter(doc);
  const seoBtn = doc.querySelector('[data-blog-filter="Technical SEO"]');
  const allBtn = doc.querySelector('[data-blog-filter="All"]');
  const cards = [...doc.querySelectorAll('[data-blog-topic]')];

  seoBtn.click();
  assert.equal(seoBtn.getAttribute('aria-pressed'), 'true');
  assert.equal(allBtn.getAttribute('aria-pressed'), 'false');
  assert.equal(cards[0].hidden, true);
  assert.equal(cards[1].hidden, false);

  allBtn.click();
  assert.equal(allBtn.getAttribute('aria-pressed'), 'true');
  assert.equal(cards[0].hidden, false);
  assert.equal(cards[1].hidden, false);
});

test('returns cleanly when required controls are missing or no document exists', () => {
  assert.doesNotThrow(() => initBlogFilter(null));
  const emptyWin = new Window({ url: 'https://example.test/' });
  assert.doesNotThrow(() => initBlogFilter(emptyWin.document));
});
