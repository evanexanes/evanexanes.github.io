/*
Program name : menu.test.mjs
Description  : Unit tests for the phone menu drawer module.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-26

History
Date          Description                       Programmer name
2026-11-26    Initial Implementation            EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Window } from 'happy-dom';
import { SITE } from '../../src/site/address.mjs';
import { initMenu } from '../../src/scripts/menu.js';

/* Element identity. assert.equal on two happy-dom nodes walks the whole tree when it fails (47 s measured). */
const same = (a, b, msg) => assert.ok(a === b, msg);

/* A page with today's drawer hooks. `reduce` sets prefers-reduced-motion. Hide timers are recorded, then run by flush(). */
function setup({ reduce = true } = {}) {
  const win = new Window({ url: `${SITE}/` });
  const media = {};
  win.matchMedia = (q) => (media[q] = { matches: q.includes('reduce') ? reduce : false, addEventListener(type, fn) { this.onchange = fn; }, removeEventListener() {} });
  const delays = [];
  const timers = [];
  win.setTimeout = (fn, ms) => { delays.push(ms); timers.push(fn); return timers.length; };
  win.clearTimeout = () => {};
  const doc = win.document;
  doc.body.innerHTML = `<button id="nav-toggle" type="button" aria-expanded="false" aria-controls="site-drawer" aria-label="Open menu">Menu</button>
    <div id="drawer-shade" hidden></div>
    <div id="site-drawer" hidden><button type="button" data-drawer-close aria-label="Close menu">X</button>
      <nav class="drawer-nav"><a href="index.html#work">Work</a><a href="06-about.html">About</a></nav></div>`;
  doc.addEventListener('click', (e) => e.preventDefault());   /* fixture links never navigate */
  initMenu(doc, win);
  return { win, doc, media, delays, flush: () => timers.splice(0).forEach((fn) => fn()),
    toggle: doc.getElementById('nav-toggle'), drawer: doc.getElementById('site-drawer') };
}
/* Presses a key on whatever has focus. */
const press = (win, doc, key, shiftKey = false) => doc.activeElement.dispatchEvent(new win.KeyboardEvent('keydown', { key, shiftKey, bubbles: true, cancelable: true }));

test('the button opens the drawer and focuses its first page link', () => {
  const { doc, toggle, drawer } = setup();
  toggle.click();
  assert.equal(toggle.getAttribute('aria-expanded'), 'true');
  assert.equal(toggle.getAttribute('aria-label'), 'Close menu');
  assert.equal(drawer.hidden, false);
  assert.equal(doc.activeElement.textContent, 'Work');
});
test('under reduced motion, Escape hides it with no delay and returns focus', () => {
  const { win, doc, toggle, drawer, delays, flush } = setup();
  toggle.click();
  press(win, doc, 'Escape');
  assert.equal(toggle.getAttribute('aria-expanded'), 'false');
  same(doc.activeElement, toggle, 'focus');
  assert.deepEqual(delays, [0]);
  flush();
  assert.equal(drawer.hidden, true);
});
test('with motion on, the drawer stays visible through the 260 ms slide-out', () => {
  const { win, doc, toggle, drawer, delays, flush } = setup({ reduce: false });
  toggle.click();
  press(win, doc, 'Escape');
  assert.deepEqual(delays, [260]);
  assert.equal(drawer.hidden, false);
  flush();
  assert.equal(drawer.hidden, true);
});
test('Tab wraps from the last item to the first, Shift+Tab the other way', () => {
  const { win, doc, toggle } = setup();
  toggle.click();
  const items = [...doc.querySelectorAll('#site-drawer a, #site-drawer button')];
  items.at(-1).focus();
  press(win, doc, 'Tab');
  same(doc.activeElement, items[0], 'focus');
  press(win, doc, 'Tab', true);
  same(doc.activeElement, items.at(-1), 'focus');
});
test('the close button and the shade close it and return focus', () => {
  for (const part of ['[data-drawer-close]', '#drawer-shade']) {
    const { doc, toggle } = setup();
    toggle.click();
    doc.querySelector(part).click();
    assert.equal(toggle.getAttribute('aria-expanded'), 'false', part);
    same(doc.activeElement, toggle, part);
  }
});
test('a page link closes it and returns focus; an in-page #work link leaves focus alone', () => {
  const page = setup();
  page.toggle.click();
  page.doc.querySelector('a[href="06-about.html"]').click();
  assert.equal(page.toggle.getAttribute('aria-expanded'), 'false');
  same(page.doc.activeElement, page.toggle, 'focus');
  const anchor = setup();
  anchor.toggle.click();
  const work = anchor.doc.querySelector('a[href="index.html#work"]');
  work.click();
  assert.equal(anchor.toggle.getAttribute('aria-expanded'), 'false');
  same(anchor.doc.activeElement, work, 'focus');
});
test('widening the window past 1024 px closes it', () => {
  const { toggle, media } = setup();
  toggle.click();
  media['(min-width: 1025px)'].onchange({ matches: true });
  assert.equal(toggle.getAttribute('aria-expanded'), 'false');
});
