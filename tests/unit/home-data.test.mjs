/*
Program name : home-data.test.mjs
Description  : Checks the Home data arrays: shapes, unique slugs, links and private details.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-04

History
Date          Description                       Programmer name
2026-12-04    Initial Implementation            EPPE
2026-12-05    Allow the quoted page titles    EPPE
2026-12-05    Check Home media image data     EPPE
2026-12-06    Expect Sample Fix in navLinks   EPPE
2026-12-06    Check Home closing link           EPPE
2026-12-07    Squash for launch                 EPPE
2026-12-10    Footer checks moved to shared     EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { homeCopy } from '../../src/data/homeCopy.js';
import { CAL_URL } from '../../src/data/booking.js';
import { navLinks } from '../../src/data/navLinks.js';
import { projects, CATEGORIES } from '../../src/data/projects.js';
import { skills, SKILL_GROUPS } from '../../src/data/skills.js';
import { steps } from '../../src/data/steps.js';
import { repoDenylist } from '../../src/data/repoDenylist.js';
import { heroImage, whoForScenes } from '../../src/data/homeMedia.js';

/* Every string inside a value, however deeply it is nested. */
const strings = (value) => (typeof value === 'string' ? [value]
  : value && typeof value === 'object' ? Object.values(value).flatMap(strings) : []);

test('homeCopy has one object for every section', () => {
  for (const key of ['meta', 'nav', 'hero', 'problems', 'proof', 'sampleFix', 'steps', 'whoFor',
    'projects', 'about', 'closing', 'repos', 'footer']) {
    assert.equal(typeof homeCopy[key], 'object', key);
    assert.ok(strings(homeCopy[key]).length, key);
  }
});

// Home has no form: its closing line points at the Contact page.
test('the closing offers the Contact page instead of a form', () => {
  assert.equal(homeCopy.form, undefined);
  assert.equal(homeCopy.closing.alt.href, '07-contact.html');
  assert.equal(
    `${homeCopy.closing.alt.before}${homeCopy.closing.alt.linkLabel}${homeCopy.closing.alt.after}`,
    'Prefer to write first? Use the form or email on the Contact page.',
  );
  assert.equal(homeCopy.sampleFix.href, 'sample-fix.html');
});

test('the booking link is the 30-minute Cal.com event', () => {
  assert.equal(CAL_URL, 'https://cal.com/evan-exanes/30min');
});

test('slugs are present and unique within each array', () => {
  for (const [name, list] of Object.entries({ navLinks, projects, CATEGORIES, skills, SKILL_GROUPS, steps })) {
    const slugs = list.map((item) => item.slug);
    assert.ok(slugs.every(Boolean), name);
    assert.equal(new Set(slugs).size, slugs.length, name);
  }
});

test('the header links are the five pages, in order', () => {
  assert.deepEqual(navLinks.map((l) => [l.slug, l.label, l.href]), [
    ['home', 'Home', '/'],
    ['services', 'Services', '/services.html'],
    ['work', 'Work', '/work.html'],
    ['sample-fix', 'Sample Fix', '/sample-fix.html'],
    ['about', 'About', '/06-about.html'],
  ]);
});

test('categories start with all, and every project sits in one', () => {
  assert.deepEqual(CATEGORIES.map((c) => c.slug), ['all', 'client', 'sites', 'school']);
  for (const p of projects) assert.ok(['client', 'sites', 'school'].includes(p.category), p.slug);
});

test('ten projects: one client, five own sites, four school', () => {
  const count = (c) => projects.filter((p) => p.category === c).length;
  assert.deepEqual([projects.length, count('client'), count('sites'), count('school')], [10, 1, 5, 4]);
});

test('every project has its card text and at least one link', () => {
  for (const p of projects) {
    for (const key of ['tag', 'title', 'summary']) assert.ok(p[key], `${p.slug} ${key}`);
    assert.ok(Array.isArray(p.tags) && p.tags.length, `${p.slug} tags`);
    assert.ok(p.href || p.repo, `${p.slug} link`);
    if (p.href) assert.ok(['case', 'live'].includes(p.hrefType), `${p.slug} hrefType`);
  }
});

test('every skill sits in a listed group, and there are six steps', () => {
  const groups = SKILL_GROUPS.map((g) => g.slug);
  assert.equal(groups.length, 4);
  for (const s of skills) assert.ok(groups.includes(s.group), s.slug);
  assert.equal(steps.length, 6);
  for (const s of steps) assert.ok(s.when && s.what, s.slug);
});

test('the two uncleaned practice repositories are never listed', () => {
  for (const name of ['blog-website', 'ecommerce-website']) assert.ok(repoDenylist.includes(name), name);
});

test('the employer is named only on the client card', () => {
  const named = projects.filter((p) => /tecadvance/i.test(JSON.stringify(p)));
  assert.deepEqual(named.map((p) => p.category), ['client']);
  assert.doesNotMatch(strings([homeCopy, navLinks, skills, SKILL_GROUPS, steps]).join('\n'), /tecadvance/i);
});

test('no phone number in any text', () => {
  const text = strings([homeCopy, navLinks, projects, skills, SKILL_GROUPS, steps])
    .filter((s) => !/^(https?:|mailto:)/.test(s));
  for (const s of text) assert.doesNotMatch(s, /\+?\d[\d\s-]{7,}/, s);
});

// The search preview quotes real page titles (WordPress puts an en dash in them), so it is not our copy.
test('no dash characters in the copy', () => {
  const cards = homeCopy.problems.cards.map(({ preview, ...card }) => card);
  const copy = { ...homeCopy, problems: { ...homeCopy.problems, cards } };
  for (const s of strings([copy, projects, skills, steps])) assert.doesNotMatch(s, /[–—]/, s);
});

// Pins the exempt strings to the two recorded "before" titles, so nothing else hides there.
test('the search preview quotes the two recorded page titles', () => {
  const previews = homeCopy.problems.cards.flatMap((card) => card.preview ?? []);
  assert.deepEqual(previews.map((r) => r.title), ['About – Corporate Website', 'Services – Corporate Website']);
});

test('homeMedia supplies the hero image and four audience scenes', () => {
  assert.ok(heroImage.src && heroImage.width > 0 && heroImage.height > 0 && heroImage.alt);
  assert.deepEqual(whoForScenes.map((s) => s.slug), ['clinic', 'workshop', 'cafe', 'office']);
  for (const scene of whoForScenes) {
    assert.ok(scene.src && scene.width === 640 && scene.height === 480 && scene.alt, scene.slug);
  }
  for (const s of strings([heroImage, whoForScenes])) {
    assert.doesNotMatch(s, /tecadvance/i, s);
    assert.doesNotMatch(s, /[–—]/, s);
  }
});
