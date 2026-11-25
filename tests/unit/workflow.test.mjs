/*
Program name : workflow.test.mjs
Description  : Unit test that the CI workflow only checks and never deploys.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-26

History
Date          Description                       Programmer name
2026-11-26    Initial Implementation            EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('the workflow only checks: push to astro, read-only, no deploy', () => {
  const y = readFileSync('.github/workflows/site.yml', 'utf8');
  assert.match(y, /branches:\s*\[\s*astro\s*\]/);
  assert.match(y, /contents:\s*read/);
  assert.match(y, /node-version-file:\s*\.node-version/);
  assert.doesNotMatch(y, /deploy-pages|upload-pages-artifact|workflow_dispatch|pages:\s*write/);
  assert.doesNotMatch(y, /:\s*write\b/);
});
