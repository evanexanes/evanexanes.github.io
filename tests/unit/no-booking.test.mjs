/*
Program name : no-booking.test.mjs
Description  : Ensures zero booking, calendar or call wording remains across site copy and components.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

/* Pattern matching retired booking, calendar or consultation wording. */
const RETIRED = /\bcall\b|calls|booking|cal\.com/i;

/* Reviewed lines kept on purpose, each with file, text and why; expected empty. */
const KEPT = [];

/* Recursively collects every file path under a directory. */
function walk(dir) {
  const entries = readdirSync(dir, { withFileTypes: true });
  return entries.flatMap((entry) => {
    const full = join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

test('no booking or call wording in src', () => {
  const roots = ['src/data', 'src/site', 'src/components'];
  const unexpected = [];

  for (const root of roots) {
    for (const file of walk(root).sort()) {
      const normalized = file.replaceAll('\\', '/');
      const lines = readFileSync(file, 'utf8').split('\n');
      for (let i = 0; i < lines.length; i += 1) {
        const line = lines[i];
        if (!RETIRED.test(line)) continue;
        const kept = KEPT.some((item) => item.file === normalized && line.includes(item.text) && item.why);
        if (!kept) {
          unexpected.push(`${normalized}:${i + 1}: ${line.trim()}`);
        }
      }
    }
  }

  assert.deepEqual(unexpected, []);
});
