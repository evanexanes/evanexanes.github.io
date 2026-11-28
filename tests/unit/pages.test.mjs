/*
Program name : pages.test.mjs
Description  : Unit tests for the page list, page paths, menu state and sister sites.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-22

History
Date          Description                       Programmer name
2026-11-22    Initial Implementation            EPPE
2026-11-28    Add services, work and privacy    EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { NEW_PAGES, PORTED_PAGES, SITEMAP_PAGES, PROJECT_SITES, pathFor, navCurrent } from '../../src/site/pages.mjs';

test('ten ported pages plus three new pages, Home first in the 14-page sitemap', () => {
  assert.equal(PORTED_PAGES.length, 10);
  assert.deepEqual(NEW_PAGES, ['services', 'work', 'privacy']);
  assert.equal(SITEMAP_PAGES.length, 14);
  assert.deepEqual(SITEMAP_PAGES.slice(0, 4), ['index', 'services', 'work', 'privacy']);
});
test('every ported slug plus index is a page on main', () => {
  const onMain = execFileSync('git', ['ls-tree', '--name-only', 'main']).toString().split('\n');
  for (const s of ['index', ...PORTED_PAGES]) assert.ok(onMain.includes(`${s}.html`), s);
});
test('paths and the current menu item', () => {
  assert.equal(pathFor('index'), '/');
  assert.equal(pathFor('services'), '/services.html');
  assert.equal(pathFor('work'), '/work.html');
  assert.equal(pathFor('privacy'), '/privacy.html');
  assert.equal(pathFor('06-about'), '/06-about.html');
  assert.equal(navCurrent('index'), 'home');
  assert.equal(navCurrent('services'), 'services');
  assert.equal(navCurrent('work'), 'work');
  assert.equal(navCurrent('privacy'), 'privacy');
  assert.equal(navCurrent('06-about'), 'about');
  assert.equal(navCurrent('07-contact'), 'contact');
  assert.equal(navCurrent('09-case-study-motopulse'), 'work');
});
test('the project sites are other repos, never pages of this one', () => {
  assert.equal(PROJECT_SITES.length, 5);
  assert.ok(!SITEMAP_PAGES.some((s) => PROJECT_SITES.includes(s)));
});
