/*
Program name : theme.test.mjs
Description  : Unit tests for the theme switch and safe storage.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-26

History
Date          Description                       Programmer name
2026-11-26    Initial Implementation            EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Window } from 'happy-dom';
import { initTheme, safeStorage } from '../../src/scripts/theme.js';

test('the switch flips light to dark, saves it and presses every switch', () => {
  const doc = new Window().document;
  doc.documentElement.setAttribute('data-theme', 'light');
  doc.body.innerHTML = '<button data-theme-toggle aria-pressed="false"></button><button data-theme-toggle aria-pressed="false"></button>';
  const saved = {};
  initTheme(doc, { get: (k) => saved[k] ?? null, set: (k, v) => { saved[k] = v; } });
  doc.querySelector('[data-theme-toggle]').click();
  assert.equal(doc.documentElement.getAttribute('data-theme'), 'dark');
  assert.equal(saved.theme, 'dark');
  assert.deepEqual([...doc.querySelectorAll('[data-theme-toggle]')].map((b) => b.getAttribute('aria-pressed')), ['true', 'true']);
});
test('blocked storage never throws', () => {
  const s = safeStorage({ get localStorage() { throw new Error('blocked'); } });
  assert.equal(s.get('theme'), null);
  assert.doesNotThrow(() => s.set('theme', 'dark'));
});
