/*
Program name : gate-lib.test.mjs
Description  : Checks that gitShow throws quietly for a path git does not have.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-06

History
Date          Description                       Programmer name
2026-12-06    Initial Implementation            EPPE
2026-12-07    Squash for launch                 EPPE
2026-12-10    Check textOf merges entities    EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { gitShow, parse, textOf } from '../../scripts/gates/lib.mjs';

test('gitShow throws for a path that is not in the ref', () => {
  assert.throws(() => gitShow('HEAD', 'no-such-page.html'));
});

// A child process shows what reaches the terminal: nothing, not git's "fatal: path ..." line.
test('gitShow prints nothing to stderr when the path is missing', () => {
  const code = "import { gitShow } from './scripts/gates/lib.mjs'; try { gitShow('HEAD', 'no-such-page.html'); } catch {}";
  const run = spawnSync(process.execPath, ['--input-type=module', '-e', code], { encoding: 'utf8' });
  assert.equal(run.status, 0);
  assert.equal(run.stderr, '');
});

test('textOf merges HTML entity text nodes such as &#x27;', () => {
  const doc = parse('<main><p>Google&#x27;s free tools</p></main>');
  assert.equal(textOf(doc.querySelector('main')), "Google's free tools");
});
