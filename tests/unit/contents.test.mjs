/*
Program name : contents.test.mjs
Description  : Checks the contents list marks the section in view.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Window } from 'happy-dom';
import { initContents } from '../../src/scripts/contents.js';

/* A happy-dom document holding a contents list and its three sections. */
function setup() {
  const win = new Window({ url: 'https://example.test/' });
  win.document.body.innerHTML = '<nav data-contents><a href="#a">A</a><a href="#b">B</a><a href="#c">C</a></nav><section id="a"></section><section id="b"></section><section id="c"></section>';
  return win.document;
}

/* Records its callback so a test can report which sections are in view. */
class FakeObserver {
  static last;
  constructor(callback) { this.callback = callback; this.seen = []; FakeObserver.last = this; }
  observe(el) { this.seen.push(el); }
  disconnect() {}
}

/* Reports one section as entering or leaving the view. */
const report = (doc, id, isIntersecting) => FakeObserver.last.callback([{ target: doc.getElementById(id), isIntersecting }]);
/* Ids of the links currently marked. */
const current = (doc) => [...doc.querySelectorAll('[data-contents] a[aria-current="location"]')].map((a) => a.getAttribute('href'));

test('the section in view gets aria-current=location', () => {
  const doc = setup();
  initContents(doc, FakeObserver);
  assert.equal(FakeObserver.last.seen.length, 3);
  report(doc, 'b', true);
  assert.deepEqual(current(doc), ['#b']);
});

test('only one link is current at a time', () => {
  const doc = setup();
  initContents(doc, FakeObserver);
  report(doc, 'b', true);
  report(doc, 'c', true);
  assert.deepEqual(current(doc), ['#b'], 'the topmost section in view wins');
  report(doc, 'b', false);
  assert.deepEqual(current(doc), ['#c']);
});

test('no Observer, no error', () => {
  const doc = setup();
  assert.doesNotThrow(() => initContents(doc, undefined));
  assert.deepEqual(current(doc), []);
});
