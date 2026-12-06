/*
Program name : home-logic.test.mjs
Description  : Tests the Home helpers: project filter, form key and repository list.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-05

History
Date          Description                       Programmer name
2026-12-05    Initial Implementation            EPPE
2026-12-06    Use Contact form wording          EPPE
2026-12-06    Drop the unused contact helpers   EPPE
2026-12-07    Squash for launch                 EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { filterProjects } from '../../src/lib/filterProjects.js';
import { WEB3FORMS_KEY } from '../../src/lib/contact.js';
import { pickRepos, loadRepos } from '../../src/lib/repos.js';

const list = [
  { slug: 'a', title: 'Shop', summary: 'A store', category: 'sites', tags: ['WordPress'] },
  { slug: 'b', title: 'Bank', summary: 'Desktop app', category: 'school', tags: ['Java'] },
  { slug: 'c', title: 'Articles', summary: 'Blog writing', category: 'client', tags: ['WordPress'] },
];
/* The slugs of a filtered list, in order. */
const slugs = (options) => filterProjects(list, options).map((p) => p.slug);

test('filterProjects with no options returns everything in order', () => {
  assert.deepEqual(filterProjects(list).map((p) => p.slug), ['a', 'b', 'c']);
});
test('filterProjects by category, by query, by both, and with no match', () => {
  assert.deepEqual(slugs({ category: 'school' }), ['b']);
  assert.deepEqual(slugs({ query: 'wordpress' }), ['a', 'c']);
  assert.deepEqual(slugs({ query: '  DESKTOP ' }), ['b']);
  assert.deepEqual(slugs({ query: 'shop' }), ['a']);
  assert.deepEqual(slugs({ category: 'client', query: 'wordpress' }), ['c']);
  assert.deepEqual(slugs({ query: 'cobol' }), []);
});

/* A stand-in fetch that records its calls and answers with one response. */
const stub = (response) => {
  const calls = [];
  const fetchImpl = async (...args) => { calls.push(args); return response; };
  return { calls, fetchImpl };
};
/* A stand-in response with the given status and JSON body. */
const reply = (status, body) => ({ ok: status < 400, status, json: async () => body });
/* A fetch that fails the way a dropped network does. */
const offline = async () => { throw new TypeError('network down'); };

test('the access key is the one the live Contact page uses', () => {
  assert.equal(WEB3FORMS_KEY, 'dae31f1c-c049-45db-a905-1a70c41cd405');
});

/* One repository as GitHub's API returns it. */
const repo = (name, pushed, extra = {}) => ({
  name, description: `${name} d`, html_url: `https://github.com/evanexanes/${name}`,
  language: 'JavaScript', pushed_at: pushed, fork: false, archived: false, ...extra,
});

test('pickRepos drops forks, archived and denylisted, and puts the newest first', () => {
  const picked = pickRepos([
    repo('old', '2026-01-01T00:00:00Z'),
    repo('forked', '2026-12-01T00:00:00Z', { fork: true }),
    repo('shelved', '2026-12-01T00:00:00Z', { archived: true }),
    repo('hidden', '2026-12-01T00:00:00Z'),
    repo('new', '2026-11-01T00:00:00Z'),
  ], ['hidden']);
  assert.deepEqual(picked.map((r) => r.name), ['new', 'old']);
  assert.deepEqual(picked[0], {
    name: 'new', description: 'new d', url: 'https://github.com/evanexanes/new',
    language: 'JavaScript', pushedAt: '2026-11-01T00:00:00Z',
  });
});
test('pickRepos shows at most six', () => {
  const many = Array.from({ length: 9 }, (_, i) => repo(`r${i}`, `2026-0${i + 1}-01T00:00:00Z`));
  assert.deepEqual(pickRepos(many, []).map((r) => r.name), ['r8', 'r7', 'r6', 'r5', 'r4', 'r3']);
});
test('loadRepos asks GitHub once and returns the picked list', async () => {
  const { calls, fetchImpl } = stub(reply(200, [repo('one', '2026-01-01T00:00:00Z'), repo('blog-website', '2026-02-01T00:00:00Z')]));
  const result = await loadRepos(fetchImpl);
  assert.deepEqual(result.repos.map((r) => r.name), ['one']);
  assert.equal(calls.length, 1);
  assert.equal(calls[0][0], 'https://api.github.com/users/evanexanes/repos?per_page=100');
});
test('loadRepos names a rate limit and any other failure', async () => {
  assert.deepEqual(await loadRepos(stub(reply(403, {})).fetchImpl), { error: 'rate' });
  assert.deepEqual(await loadRepos(stub(reply(500, {})).fetchImpl), { error: 'network' });
  assert.deepEqual(await loadRepos(offline), { error: 'network' });
});
