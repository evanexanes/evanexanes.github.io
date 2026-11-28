/*
Program name : speed.test.mjs
Description  : Unit tests for live speed placeholders and pre-deploy guard.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-28

History
Date          Description                       Programmer name
2026-11-28    Initial Implementation            EPPE
2026-11-28    Assert filled live speed values   EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LIVE_SPEED, hasUnfilledSpeed } from '../../src/site/speed.mjs';

test('LIVE_SPEED holds the live measured values with no placeholder tokens', () => {
  assert.deepEqual(LIVE_SPEED, {
    perf: '100/100',
    lcp: '1.2 s',
    measuredOn: '28 November 2026',
  });
  assert.equal(
    hasUnfilledSpeed(`<p>Measured on ${LIVE_SPEED.measuredOn}: ${LIVE_SPEED.perf}, ${LIVE_SPEED.lcp}</p>`),
    false,
  );
});

test('hasUnfilledSpeed catches any {{...}} token and clears once filled', () => {
  assert.equal(hasUnfilledSpeed('<p>Scored {{perf}} in 1.2 s on 2026-11-28.</p>'), true);
  assert.equal(hasUnfilledSpeed('<p>Only {{lcp}} left</p>'), true);
  assert.equal(hasUnfilledSpeed('<p>Only {{measured_on}} left</p>'), true);
  assert.equal(hasUnfilledSpeed('<p>Scored 99 in 1.2 s on 2026-11-28.</p>'), false);
});
