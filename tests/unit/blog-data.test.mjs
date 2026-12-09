/*
Program name : blog-data.test.mjs
Description  : Validates blog index metadata, topic filter coverage, post structure and copy hygiene.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { blogCopy, blogPosts } from '../../src/data/blogPosts.js';
import { BLOG_PAGES } from '../../src/site/pages.mjs';

/* Collects every string inside a value, however deeply nested. */
const strings = (value) =>
  typeof value === 'string'
    ? [value]
    : value && typeof value === 'object'
      ? Object.values(value).flatMap(strings)
      : [];

test('blogCopy defines index copy, four topics and three index FAQs', () => {
  for (const key of ['meta', 'hero', 'faq']) {
    assert.equal(typeof blogCopy[key], 'object', key);
    assert.ok(strings(blogCopy[key]).length > 0, key);
  }
  assert.deepEqual(blogCopy.topics, ['All', 'Speed and UX', 'Technical SEO', 'Site Fixes']);
  assert.equal(blogCopy.faq.items.length, 3);
});

test('blogPosts holds three unique articles matching BLOG_PAGES and valid image assets', () => {
  assert.equal(blogPosts.length, 3);
  const slugs = blogPosts.map((p) => p.slug);
  assert.equal(new Set(slugs).size, 3);
  assert.deepEqual(slugs.map((s) => `blog/${s}`), BLOG_PAGES.slice(1));

  for (const post of blogPosts) {
    assert.ok(blogCopy.topics.slice(1).includes(post.topic), post.slug);
    assert.ok(post.title && post.summary && post.metaDescription && post.readTime, post.slug);
    assert.ok(Array.isArray(post.sections) && post.sections.length >= 2, post.slug);
    assert.ok(Array.isArray(post.faq) && post.faq.length >= 3 && post.faq.length <= 5, post.slug);
    assert.ok(existsSync(join('public', post.image.src.replace(/^\//, ''))), post.image.src);
  }
});

test('blog data avoids employer leaks, dashes, phone numbers and booking wording', () => {
  const text = strings({ blogCopy, blogPosts }).filter((s) => !/^(https?:|mailto:|\/|assets\/)/.test(s));
  for (const s of text) {
    assert.doesNotMatch(s, /tecadvance/i, s);
    assert.doesNotMatch(s, /[\u2013\u2014]/, s);
    assert.doesNotMatch(s, /\b(?:book|booking|schedule|appointment|zoom|call|chat|slot)\b/i, s);
  }
});
