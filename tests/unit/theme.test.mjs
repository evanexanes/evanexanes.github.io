/*
Program name : theme.test.mjs
Description  : Unit tests for the safe storage behind the theme choice.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-26

History
Date          Description                       Programmer name
2026-11-26    Initial Implementation            EPPE
2026-12-06    Drop the initTheme test           EPPE
2026-12-07    Squash for launch                 EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Window } from 'happy-dom';
import { safeStorage } from '../../src/scripts/theme.js';

test('blocked storage never throws', () => {
  const s = safeStorage({ get localStorage() { throw new Error('blocked'); } });
  assert.equal(s.get('theme'), null);
  assert.doesNotThrow(() => s.set('theme', 'dark'));
});
