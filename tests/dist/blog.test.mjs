/*
Program name : blog.test.mjs
Description  : Checks the built Blog index and three article pages in dist against metadata, JSON-LD and UI rules.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Match blog article selectors    EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { blogCopy, blogPosts } from '../../src/data/blogPosts.js';
import { navLinks } from '../../src/data/navLinks.js';
import { CTA_LABEL, CTA_HREF } from '../../src/site/agreed.mjs';
import { parse, textOf } from '../../scripts/gates/lib.mjs';

/* Reads a built HTML file from dist. */
const read = (file) => readFileSync(`dist/${file}`, 'utf8');

/* Merges entity text nodes and normalizes punctuation spacing introduced when textOf joins inline nodes. */
const cleanText = (node) => {
  node.normalize();
  return textOf(node).replace(/\s+([,.;:!?)])/g, '$1');
};

test('dist/blog.html renders 4 filter buttons, 3 article cards, FAQPage JSON-LD and active Blog nav', () => {
  const html = read('blog.html');
  const doc = parse(html);

  assert.equal(cleanText(doc.querySelector('head title')), blogCopy.meta.title);
  assert.equal(doc.querySelector('head meta[name="description"]')?.getAttribute('content'), blogCopy.meta.description);
  const preloads = [...doc.querySelectorAll('head link[rel="preload"][as="font"]')].map((el) => el.getAttribute('href'));
  assert.deepEqual(preloads, ['/assets/fonts/newsreader-latin.woff2']);

  const buttons = [...doc.querySelectorAll('[data-blog-filter]')];
  assert.deepEqual(
    buttons.map((b) => textOf(b)),
    blogCopy.topics,
  );
  assert.equal(buttons[0].getAttribute('aria-pressed'), 'true');

  const cards = [...doc.querySelectorAll('[data-blog-topic]')];
  assert.equal(cards.length, 3);
  for (const post of blogPosts) {
    assert.ok(doc.querySelector(`a[href="/blog/${post.slug}.html"]`), `missing card link for ${post.slug}`);
  }

  const headerLinks = [...doc.querySelectorAll('header nav ul a')].map((a) => ({
    label: textOf(a),
    href: a.getAttribute('href'),
    current: a.getAttribute('aria-current'),
  }));
  assert.deepEqual(
    headerLinks,
    navLinks.map(({ slug, label, href }) => ({
      label,
      href,
      current: slug === 'blog' ? 'page' : null,
    })),
  );

  const blocks = [...doc.querySelectorAll('script[type="application/ld+json"]')].map((s) => JSON.parse(s.textContent));
  assert.equal(blocks.find((b) => b['@type'] === 'FAQPage')?.mainEntity?.length, 3);

  const finalCta = doc.querySelector('#final-cta a[data-cta="final"]');
  assert.ok(finalCta);
  assert.equal(textOf(finalCta), CTA_LABEL);
  assert.equal(finalCta.getAttribute('href'), CTA_HREF);

  assert.equal(doc.querySelectorAll('a[href*="cal.com"]').length, 0);
  assert.doesNotMatch(html, /tecadvance/i);
  assert.doesNotMatch(cleanText(doc.body), /[–—]/);
  assert.equal(doc.querySelectorAll('astro-island').length, 1);
});

test('all three dist/blog/<slug>.html pages emit BlogPosting + FAQPage, clean copy and active Blog nav', () => {
  for (const post of blogPosts) {
    const html = read(`blog/${post.slug}.html`);
    const doc = parse(html);

    assert.equal(doc.querySelector('head link[rel="preload"][as="font"]')?.getAttribute('href'), '/assets/fonts/newsreader-latin.woff2', post.slug);
    assert.equal(doc.querySelector('header nav ul a[href="/blog.html"]')?.getAttribute('aria-current'), 'page', post.slug);
    assert.equal(cleanText(doc.querySelector('#hero h1')), post.title, post.slug);
    assert.equal(doc.querySelectorAll('[data-contents] a').length, post.sections.length, post.slug);

    const img = doc.querySelector('#hero figure img');
    assert.ok(img, `${post.slug}: missing featured image`);
    assert.equal(img.getAttribute('src'), post.image.src, post.slug);
    assert.ok(Number(img.getAttribute('width')) > 0, post.slug);
    assert.ok(Number(img.getAttribute('height')) > 0, post.slug);

    const blocks = [...doc.querySelectorAll('script[type="application/ld+json"]')].map((s) => JSON.parse(s.textContent));
    assert.ok(blocks.some((b) => b['@type'] === 'BlogPosting' && b.headline === post.title), post.slug);
    assert.equal(blocks.find((b) => b['@type'] === 'FAQPage')?.mainEntity?.length, post.faq.length, post.slug);

    const finalCta = doc.querySelector('#final-cta a[data-cta="final"]');
    assert.ok(finalCta, post.slug);
    assert.equal(textOf(finalCta), CTA_LABEL, post.slug);

    assert.equal(doc.querySelectorAll('a[href*="cal.com"]').length, 0, post.slug);
    assert.doesNotMatch(html, /tecadvance/i, post.slug);
    assert.doesNotMatch(cleanText(doc.body), /[–—]/, post.slug);
    assert.equal(doc.querySelectorAll('astro-island').length, 1, post.slug);
  }
});
