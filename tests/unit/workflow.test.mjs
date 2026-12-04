/*
Program name : workflow.test.mjs
Description  : Unit test that the CI workflow only checks and never deploys.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-26

History
Date          Description                       Programmer name
2026-11-26    Initial Implementation            EPPE
2026-11-28    Test manual Pages deploy yml    EPPE
2026-12-04    Check redesign branch too       EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('the workflow only checks: push to astro or redesign, read-only, no deploy', () => {
  const y = readFileSync('.github/workflows/site.yml', 'utf8');
  assert.match(y, /branches:\s*\[\s*astro,\s*redesign\s*\]/);
  assert.match(y, /contents:\s*read/);
  assert.match(y, /node-version-file:\s*\.node-version/);
  assert.doesNotMatch(y, /deploy-pages|upload-pages-artifact|workflow_dispatch|pages:\s*write/);
  assert.doesNotMatch(y, /:\s*write\b/);
});

test('deploy workflow runs only on workflow_dispatch, verifies gates, and deploys dist to Pages', () => {
  const d = readFileSync('.github/workflows/deploy.yml', 'utf8');
  assert.match(d, /^on:\s*\n\s+workflow_dispatch:/m);
  assert.doesNotMatch(d, /^\s+(?:push|pull_request|schedule):/m);
  assert.match(d, /contents:\s*read/);
  assert.match(d, /pages:\s*write/);
  assert.match(d, /id-token:\s*write/);
  assert.match(d, /node-version-file:\s*\.node-version/);
  assert.match(d, /fetch-depth:\s*0/);
  assert.match(d, /git branch main origin\/main/);
  assert.match(d, /name:\s*github-pages/);
  const checkIdx = d.indexOf('npm run check');
  const uploadIdx = d.indexOf('actions/upload-pages-artifact');
  const deployIdx = d.indexOf('actions/deploy-pages');
  assert.ok(d.includes('npm ci') && d.includes('npm test') && checkIdx > -1);
  assert.ok(uploadIdx > checkIdx && deployIdx > uploadIdx);
  assert.match(d, /path:\s*dist/);
});
