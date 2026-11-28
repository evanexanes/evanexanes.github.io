/*
Program name : page-behaviours.test.mjs
Description  : Unit tests for the map, FAQ, certificates, stats and form.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-26

History
Date          Description                       Programmer name
2026-11-26    Initial Implementation            EPPE
2026-11-28    Update thanks message assertion   EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Window } from 'happy-dom';
import { SITE } from '../../src/site/address.mjs';
import { initMaps } from '../../src/scripts/map.js';
import { initFaq } from '../../src/scripts/faq.js';
import { initCertificates } from '../../src/scripts/certificates.js';
import { initStats } from '../../src/scripts/stats.js';
import { initContactForm } from '../../src/scripts/contact-form.js';

/* Element identity. assert.equal on two happy-dom nodes walks the whole tree when it fails (47 s measured). */
const same = (a, b, msg) => assert.ok(a === b, msg);
/* Lets pending promises and zero-delay timers finish. */
const settle = () => new Promise((r) => setTimeout(r, 0));
/* A happy-dom window at `url` whose body holds `html`. */
function dom(html, url = `${SITE}/`) { const win = new Window({ url }); win.document.body.innerHTML = html; return win; }

test('the map loads only on click, first in its figure as today, and takes focus', () => {
  const win = dom('<figure class="map" data-map-src="https://maps.google.com/maps?q=Taguig&output=embed" data-map-title="Map: Taguig City"><div class="map-gate"><button type="button" data-map-load hidden>Load the map</button></div><figcaption>Taguig</figcaption></figure>');
  const doc = win.document;
  initMaps(doc);
  const btn = doc.querySelector('[data-map-load]');
  assert.equal(btn.hidden, false);
  assert.equal(doc.querySelectorAll('iframe').length, 0);
  btn.click();
  const frame = doc.querySelector('figure iframe');
  same(doc.querySelector('figure').firstElementChild, frame, 'iframe first in the figure');
  assert.equal(frame.getAttribute('src'), 'https://maps.google.com/maps?q=Taguig&output=embed');
  assert.equal(frame.getAttribute('title'), 'Map: Taguig City');
  assert.equal(frame.getAttribute('loading'), 'lazy');
  assert.equal(frame.getAttribute('referrerpolicy'), 'no-referrer-when-downgrade');
  assert.equal(doc.querySelector('.map-gate').hidden, true);
  same(doc.activeElement, frame, 'focus');
});
test('opening one FAQ answer closes the other', () => {
  const win = dom('<details name="faq" open><summary>A</summary></details><details name="faq"><summary>B</summary></details>');
  const [a, b] = win.document.querySelectorAll('details');
  initFaq(win.document);
  b.open = true;
  b.dispatchEvent(new win.Event('toggle'));
  assert.equal(a.open, false);
});
test('a subject tile opens the full certificate list', () => {
  const win = dom('<a class="cert-topic" href="#cert-programming">Programming</a><details id="cert-list"><summary>Show all 33 certificates</summary><div id="cert-programming"></div></details>');
  initCertificates(win.document, win);
  win.document.querySelector('.cert-topic').click();
  assert.equal(win.document.getElementById('cert-list').open, true);
});
test('arriving with #cert-… in the address, or moving to one, opens the list', () => {
  const list = '<details id="cert-list"><summary>Show all 33 certificates</summary><div id="cert-programming"></div></details><p id="elsewhere"></p>';
  const arrived = dom(list, `${SITE}/06-about.html#cert-programming`);
  initCertificates(arrived.document, arrived);
  assert.equal(arrived.document.getElementById('cert-list').open, true);
  const moved = dom(list, `${SITE}/06-about.html#elsewhere`);
  initCertificates(moved.document, moved);
  assert.equal(moved.document.getElementById('cert-list').open, false);
  moved.location.hash = '#cert-programming';
  moved.dispatchEvent(new moved.Event('hashchange'));
  assert.equal(moved.document.getElementById('cert-list').open, true);
});
test('under reduced motion a stat keeps its real number', () => {
  const win = dom('<span class="stat-num" data-count-to="33">33</span>');
  win.matchMedia = (q) => ({ matches: q.includes('reduce') });
  initStats(win.document, win);
  assert.equal(win.document.querySelector('.stat-num').textContent, '33');
});
test('a stat counts up from 0 the first time it is seen, and prints its real number', () => {
  const win = dom('<span class="stat-num" data-count-to="33">33</span>');
  win.matchMedia = () => ({ matches: false });
  let onSeen = null;
  win.IntersectionObserver = class { constructor(cb) { onSeen = cb; } observe() {} unobserve() {} };
  const frames = [];
  win.requestAnimationFrame = (fn) => frames.push(fn);
  initStats(win.document, win);
  const el = win.document.querySelector('.stat-num');
  assert.equal(el.textContent, '0');
  onSeen([{ isIntersecting: true, target: el }]);
  frames.shift()(1000);
  frames.shift()(2500);
  assert.equal(el.textContent, '33');
  el.textContent = '7';
  win.dispatchEvent(new win.Event('beforeprint'));
  assert.equal(el.textContent, '33');
});

/* Today's contact form, wired to a fake fetch. */
function form(fetchImpl) {
  const win = dom('<form id="contact-form" action="https://api.web3forms.com/submit" method="post"><textarea name="message"></textarea><button type="submit">Send</button></form><p id="form-status" role="status" hidden></p>');
  initContactForm(win.document, fetchImpl);
  win.document.querySelector('textarea').value = 'Hello';
  return win;
}
/* Fires a cancelable submit on the form. */
const submit = (win) => win.document.getElementById('contact-form').dispatchEvent(new win.Event('submit', { cancelable: true }));
/* The status line: checks it is shown and has focus, then returns its text. */
function status(win) {
  const el = win.document.getElementById('form-status');
  assert.equal(el.hidden, false);
  same(win.document.activeElement, el, 'focus');
  return el.textContent;
}

test('a failed send keeps the message, brings the button back and says so', async () => {
  const win = form(() => Promise.reject(new Error('offline')));
  submit(win);
  await settle();
  assert.equal(win.document.querySelector('textarea').value, 'Hello');
  assert.equal(win.document.querySelector('button').disabled, false);
  assert.match(status(win), /^Sorry, that did not send\./);
});
test('a reply without success counts as a failed send', async () => {
  const win = form(() => Promise.resolve({ json: () => Promise.resolve({ success: false }) }));
  submit(win);
  await settle();
  assert.equal(win.document.querySelector('textarea').value, 'Hello');
  assert.match(status(win), /^Sorry, that did not send\./);
});
test('a second submit while sending sends nothing more', async () => {
  let calls = 0;
  const win = form(() => { calls += 1; return new Promise(() => {}); });
  submit(win);
  submit(win);
  await settle();
  assert.equal(calls, 1);
});
test('a confirmed send resets the form and says thanks', async () => {
  const win = form(() => Promise.resolve({ json: () => Promise.resolve({ success: true }) }));
  submit(win);
  await settle();
  assert.equal(win.document.querySelector('textarea').value, '');
  assert.equal(status(win), 'Thanks, your message has been sent. I reply within one working day.');
});
