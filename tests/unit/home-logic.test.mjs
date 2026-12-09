/*
Program name : home-logic.test.mjs
Description  : Tests the Contact form Web3Forms access key helper.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-05

History
Date          Description                       Programmer name
2026-12-05    Initial Implementation            EPPE
2026-12-06    Use Contact form wording          EPPE
2026-12-06    Drop the unused contact helpers   EPPE
2026-12-07    Squash for launch                 EPPE
2026-12-10    Drop deleted filter/repo tests    EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { WEB3FORMS_KEY } from '../../src/lib/contact.js';

test('the access key is the one the live Contact page uses', () => {
  assert.equal(WEB3FORMS_KEY, 'dae31f1c-c049-45db-a905-1a70c41cd405');
});
