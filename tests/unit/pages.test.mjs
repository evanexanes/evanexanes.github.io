/*
Program name : pages.test.mjs
Description  : Unit tests for the page list, page paths, menu state and sister sites.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-22

History
Date          Description                       Programmer name
2026-11-22    Initial Implementation            EPPE
2026-11-28    Add services, work and privacy    EPPE
2026-12-06    Add sample-fix to sitemap tests   EPPE
2026-12-06    Split case studies from ported    EPPE
2026-12-06    Update ported count to zero     EPPE
2026-12-06    Drop the ported count             EPPE
2026-12-07    Squash for launch                 EPPE
2026-12-10    Include 4 blog routes in 19     EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { NEW_PAGES, BLOG_PAGES, CASE_STUDY_PAGES, REBUILT_PAGES, SITEMAP_PAGES, PROJECT_SITES, pathFor, navCurrent } from '../../src/site/pages.mjs';

test('four new pages, four blog pages, eight case studies and two rebuilt pages in the 19-page sitemap', () => {
  assert.deepEqual(NEW_PAGES, ['services', 'sample-fix', 'work', 'privacy']);
  assert.equal(BLOG_PAGES.length, 4);
  assert.equal(CASE_STUDY_PAGES.length, 8);
  assert.deepEqual(REBUILT_PAGES, ['06-about', '07-contact']);
  assert.equal(SITEMAP_PAGES.length, 19);
  assert.deepEqual(SITEMAP_PAGES.slice(0, 6), ['index', 'services', 'sample-fix', 'work', 'privacy', 'blog']);
});
test('every case study and rebuilt slug plus index is a page on main', () => {
  const onMain = execFileSync('git', ['ls-tree', '--name-only', 'main']).toString().split('\n');
  for (const s of ['index', ...CASE_STUDY_PAGES, ...REBUILT_PAGES]) assert.ok(onMain.includes(`${s}.html`), s);
});
test('paths and the current menu item', () => {
  assert.equal(pathFor('index'), '/');
  assert.equal(pathFor('services'), '/services.html');
  assert.equal(pathFor('sample-fix'), '/sample-fix.html');
  assert.equal(pathFor('work'), '/work.html');
  assert.equal(pathFor('privacy'), '/privacy.html');
  assert.equal(pathFor('blog'), '/blog.html');
  assert.equal(pathFor('06-about'), '/06-about.html');
  assert.equal(navCurrent('index'), 'home');
  assert.equal(navCurrent('services'), 'services');
  assert.equal(navCurrent('sample-fix'), 'sample-fix');
  assert.equal(navCurrent('work'), 'work');
  assert.equal(navCurrent('blog'), 'blog');
  assert.equal(navCurrent('blog/why-slow-wordpress-pages-lose-mobile-enquiries'), 'blog');
  assert.equal(navCurrent('privacy'), 'privacy');
  assert.equal(navCurrent('06-about'), 'about');
  assert.equal(navCurrent('07-contact'), 'contact');
  assert.equal(navCurrent('09-case-study-motopulse'), 'work');
});
test('the project sites are other repos, never pages of this one', () => {
  assert.equal(PROJECT_SITES.length, 5);
  assert.ok(!SITEMAP_PAGES.some((s) => PROJECT_SITES.includes(s)));
});
