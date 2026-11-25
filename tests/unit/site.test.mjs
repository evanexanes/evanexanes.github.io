/*
Program name : site.test.mjs
Description  : Unit tests for the module runner that starts each init.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-26

History
Date          Description                       Programmer name
2026-11-26    Initial Implementation            EPPE
2026-11-26    Test all seven modules            EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Window } from 'happy-dom';
import { SITE } from '../../src/site/address.mjs';
import { runAll, startAll, MODULES } from '../../src/scripts/site.js';

test('one failing init does not stop the others', () => {
  const ran = [];
  const n = runAll([() => ran.push('a'), () => { throw new Error('boom'); }, () => ran.push('c')], () => {});
  assert.deepEqual(ran, ['a', 'c']);
  assert.equal(n, 2);
});
test('every module starts on a page that has none of its elements', () => {
  const win = new Window({ url: `${SITE}/` });
  assert.equal(startAll(win.document, win), MODULES.length);
});
test('a private window whose storage throws still starts every module, and the switch still works', () => {
  const win = new Window({ url: `${SITE}/` });
  Object.defineProperty(win, 'localStorage', { get() { throw new Error('blocked'); } });
  win.document.documentElement.setAttribute('data-theme', 'light');
  win.document.body.innerHTML = '<button data-theme-toggle aria-pressed="false"></button>';
  assert.equal(startAll(win.document, win), MODULES.length);
  win.document.querySelector('[data-theme-toggle]').click();
  assert.equal(win.document.documentElement.getAttribute('data-theme'), 'dark');
});
test('the runner starts all seven modules', () => {
  assert.deepEqual(MODULES, ['menu', 'theme', 'maps', 'faq', 'certificates', 'stats', 'contact-form']);
});
