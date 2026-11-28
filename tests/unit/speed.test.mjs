/*
Program name : speed.test.mjs
Description  : Unit tests for live speed placeholders and pre-deploy guard.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-28

History
Date          Description                       Programmer name
2026-11-28    Initial Implementation            EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LIVE_SPEED, hasUnfilledSpeed } from '../../src/site/speed.mjs';

test('LIVE_SPEED exposes the three pre-launch placeholder tokens', () => {
  assert.deepEqual(LIVE_SPEED, {
    perf: '{{perf}}',
    lcp: '{{lcp}}',
    measuredOn: '{{measured_on}}',
  });
});

test('hasUnfilledSpeed catches any {{...}} token and clears once filled', () => {
  assert.equal(hasUnfilledSpeed(`<p>Scored ${LIVE_SPEED.perf} in ${LIVE_SPEED.lcp} on ${LIVE_SPEED.measuredOn}</p>`), true);
  assert.equal(hasUnfilledSpeed('<p>Only {{lcp}} left</p>'), true);
  assert.equal(hasUnfilledSpeed('<p>Only {{measured_on}} left</p>'), true);
  assert.equal(hasUnfilledSpeed('<p>Scored 99 in 1.2 s on 2026-11-28.</p>'), false);
});
