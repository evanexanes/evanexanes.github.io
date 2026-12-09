/*
Program name : case-studies.test.mjs
Description  : Checks all eight built case-study pages in dist against their deck snapshots and rules.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-06

History
Date          Description                       Programmer name
2026-12-06    Initial Implementation            EPPE
2026-12-07    Squash for launch                 EPPE
2026-12-07    Assert 02 and 05 image elements EPPE
2026-12-08    Assert 03 and 04 image slots    EPPE
2026-12-09    Assert 08, 09 and 11 visuals    EPPE
2026-12-09    Assert 0 slots on all 8 studies EPPE
2026-12-10    Redesign 2: one token block       EPPE
2026-12-10    Header, footer from siteCopy      EPPE
2026-12-10    Drop deleted header/footer keys   EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CASE_STUDY_PAGES } from '../../src/site/pages.mjs';
import { caseStudies } from '../../src/data/caseStudies.js';
import { HINT_BUILT, BOOKING_LABEL_BUILT } from '../../src/site/agreed.mjs';
import { CAL_URL } from '../../src/data/booking.js';
import { navLinks } from '../../src/data/navLinks.js';
import { siteCopy } from '../../src/data/siteCopy.js';
import { parse, textOf } from '../../scripts/gates/lib.mjs';

/* Reads a built HTML file from dist. */
const read = (file) => readFileSync(`dist/${file}`, 'utf8');

/* Merges entity text nodes and normalizes punctuation spacing introduced when textOf joins inline nodes. */
const cleanText = (node) => {
  node.normalize();
  return textOf(node).replace(/\s+([,.;:!?)])/g, '$1');
};

/* Parses a deck snapshot file into ordered [key, value] entries. */
const loadDeck = (slug) =>
  readFileSync(`src/site/${slug}-deck.txt`, 'utf8')
    .split(/\r?\n/)
    .filter(Boolean)
    .map((line) => {
      const idx = line.indexOf(': ');
      assert.ok(idx > 0, `invalid deck line in ${slug}: ${line}`);
      return [line.slice(0, idx), line.slice(idx + 2)];
    });

/* Returns the excluded deck keys and reasons for a given case study namespace. */
const excludedKeysFor = (ns) => {
  const rows = [
    [`${ns}.page.mode`, 'page configuration metadata, not body text'],
    [`${ns}.page.role`, 'page configuration metadata, not body text'],
    [`${ns}.page.traffic`, 'page configuration metadata, not body text'],
    [`${ns}.page.awareness`, 'page configuration metadata, not body text'],
    [`${ns}.page.register`, 'page configuration metadata, not body text'],
    [`${ns}.page.language`, 'HTML lang attribute on root element, not body text'],
    [`${ns}.meta.title`, 'head title element, not body text'],
    [`${ns}.meta.description`, 'head meta description attribute, not body text (employer name omitted on 08)'],
    [`${ns}.cta.fud`, 'hero-CTA FUD note omitted because Case Studies cap booking links at header and closing'],
    [`${ns}.proof.visual`, 'visual slot note, not rendered copy'],
    [`${ns}.value.visual`, 'visual slot note, not rendered copy (shots render each slot directly)'],
    [`${ns}.how.visual`, 'visual slot note, not rendered copy'],
    [`${ns}.closer.visual`, 'visual slot note, not rendered copy'],
  ];
  if (ns === 'cs08') {
    rows.push(
      [`${ns}.hero.visual`, 'drawn workflow diagram specification replaced by rendered workflow panel'],
      [`${ns}.compare.visual`, 'drawn results summary specification replaced by rendered metrics panel'],
    );
  }
  return rows;
};

/* Checks that a deck media reference appears as a real img, drawn panel, or labelled NEEDED slot. */
const assertMediaOrSlot = (doc, bodyText, ref, context) => {
  if (ref.startsWith('[NEEDED:')) {
    assert.ok(bodyText.includes(ref), `missing slot label for ${context}: ${ref}`);
    return;
  }
  if (ref.startsWith('drawn:')) {
    const drawn = doc.querySelector(`main [data-drawn="${ref}"]`);
    assert.ok(drawn, `missing drawn visual for ${context}: ${ref}`);
    assert.ok(cleanText(drawn).length > 10, `empty drawn visual for ${context}: ${ref}`);
    return;
  }
  const img = doc.querySelector(`main img[src="${ref}"]`);
  assert.ok(img, `missing image for ${context}: ${ref}`);
  assert.ok(Number(img.getAttribute('width')) > 0, `missing width for ${context}: ${ref}`);
  assert.ok(Number(img.getAttribute('height')) > 0, `missing height for ${context}: ${ref}`);
  assert.ok((img.getAttribute('alt') || '').trim().length > 5, `missing alt text for ${context}: ${ref}`);
};

test('every non-excluded deck value appears verbatim in its dist case study page', () => {
  for (const study of caseStudies) {
    const { slug, ns } = study;
    const deck = loadDeck(slug);
    const deckMap = new Map(deck);
    const excluded = excludedKeysFor(ns);
    const excludedSet = new Set(excluded.map(([key]) => key));

    for (const [key] of excluded) {
      assert.ok(deckMap.has(key), `excluded key must exist in ${slug} deck: ${key}`);
    }

    const doc = parse(read(`${slug}.html`));
    const bodyText = cleanText(doc.body);

    for (const [key, value] of deck) {
      if (excludedSet.has(key)) continue;
      const suffix = key.slice(ns.length + 1);

      if (suffix === 'header.nav') {
        for (const item of value.split('; ').map((s) => s.trim())) {
          assert.ok(bodyText.includes(item), `${slug} missing nav item for ${key}: ${item}`);
        }
        continue;
      }

      if (suffix === 'hero.strip') {
        for (const chunk of value.split(';').map((s) => s.trim()).filter(Boolean)) {
          const [label, href] = chunk.split(' | ').map((s) => s.trim());
          assert.ok(bodyText.includes(label), `${slug} missing strip label for ${key}: ${label}`);
          assert.ok(doc.querySelector(`main a[href="${href}"]`), `${slug} missing strip href for ${key}: ${href}`);
        }
        continue;
      }

      if (suffix === 'hero.visual' || suffix === 'compare.visual') {
        const parts = value.split(' | ').map((s) => s.trim());
        for (const part of parts) {
          if (part.startsWith('assets/') || part.startsWith('[NEEDED:')) {
            assertMediaOrSlot(doc, bodyText, part, `${slug} ${key}`);
          } else {
            assert.ok(bodyText.includes(part), `${slug} missing visual caption for ${key}: ${part}`);
          }
        }
        continue;
      }

      if (
        /^hero\.benefit\d+$/.test(suffix) ||
        /^proof\.fact\d+$/.test(suffix) ||
        /^compare\.metric\d+$/.test(suffix)
      ) {
        const parts = value.split(' | ').map((s) => s.trim());
        assert.equal(parts.length, 2, `${slug} expected 2 pipe parts in ${key}`);
        assert.ok(bodyText.includes(parts[0]), `${slug} missing label for ${key}: ${parts[0]}`);
        assert.ok(bodyText.includes(parts[1]), `${slug} missing value for ${key}: ${parts[1]}`);
        continue;
      }

      if (/^value\.shot\d+$/.test(suffix)) {
        const [ref, caption] = value.split(' | ').map((s) => s.trim());
        assertMediaOrSlot(doc, bodyText, ref, `${slug} ${key}`);
        assert.ok(bodyText.includes(caption), `${slug} missing caption for ${key}: ${caption}`);
        continue;
      }

      if (/^value\.item\d+$/.test(suffix)) {
        const colonIdx = value.indexOf(': ');
        assert.ok(colonIdx > 0, `${slug} expected colon in ${key}`);
        const title = value.slice(0, colonIdx);
        const body = value.slice(colonIdx + 2);
        assert.ok(bodyText.includes(title), `${slug} missing item title for ${key}: ${title}`);
        assert.ok(bodyText.includes(body), `${slug} missing item body for ${key}: ${body}`);
        continue;
      }

      if (suffix === 'compare.link' || suffix === 'closer.prev' || suffix === 'closer.next') {
        const [label, href] = value.split(' | ').map((s) => s.trim());
        assert.ok(bodyText.includes(label), `${slug} missing link label for ${key}: ${label}`);
        assert.ok(doc.querySelector(`main a[href="${href}"]`), `${slug} missing link href for ${key}: ${href}`);
        continue;
      }

      assert.ok(bodyText.includes(value), `${slug} missing deck text for ${key}: ${value}`);
    }
  }
});

test('all 8 case study pages share exact section id order, 1 booking link, Denim nav/footer and zero Contact in header', () => {
  for (const slug of CASE_STUDY_PAGES) {
    const doc = parse(read(`${slug}.html`));
    const sectionIds = [...doc.querySelectorAll('main section[id]')].map((el) => el.getAttribute('id'));
    assert.deepEqual(
      sectionIds,
      ['hero', 'at-a-glance', 'what-i-built', 'results', 'differently', 'next-project'],
      slug,
    );

    const calLinks = [...doc.querySelectorAll('a[href*="cal.com"]')];
    assert.equal(calLinks.length, 1, `${slug}: expected 1 cal.com links, got ${calLinks.length}`);
    assert.equal(doc.querySelectorAll('footer a[href*="cal.com"]').length, 0, `${slug}: footer must have no booking link`);
    for (const link of calLinks) {
      assert.equal(link.getAttribute('href'), CAL_URL);
      assert.equal(link.getAttribute('target'), '_blank');
      const rel = (link.getAttribute('rel') || '').split(/\s+/);
      assert.ok(rel.includes('noopener') && rel.includes('noreferrer'), `${slug}: booking rel`);
      const label = textOf(link);
      assert.ok(
        label === BOOKING_LABEL_BUILT || label === `${BOOKING_LABEL_BUILT} ${HINT_BUILT}`,
        `${slug}: unexpected cal.com link label: ${label}`,
      );
    }

    const headerLinks = [...doc.querySelectorAll('header nav a')].map((a) => ({
      label: textOf(a),
      href: a.getAttribute('href'),
      current: a.getAttribute('aria-current'),
    }));
    assert.deepEqual(
      headerLinks,
      navLinks.map(({ slug: navSlug, label, href }) => ({
        label,
        href,
        current: navSlug === 'work' ? 'page' : null,
      })),
      slug,
    );
    assert.equal(doc.querySelector('header nav a[href*="07-contact"]'), null, `${slug}: header excludes Contact`);

    const footerLabels = [...doc.querySelectorAll('footer a')].map((a) => textOf(a));
    assert.deepEqual(
      footerLabels,
      siteCopy.footer.links.map((l) => l.label),
      slug,
    );
  }
});

test('all 8 case studies emit CreativeWork JSON-LD, keep employer out of head/JSON-LD, and have no dashes', () => {
  for (const study of caseStudies) {
    const { slug } = study;
    const html = read(`${slug}.html`);
    const doc = parse(html);

    assert.equal(cleanText(doc.querySelector('head title')), study.meta.title, slug);
    assert.equal(
      doc.querySelector('head meta[name="description"]')?.getAttribute('content'),
      study.meta.description,
      slug,
    );
    assert.equal(doc.documentElement.hasAttribute('data-page'), false, slug);
    assert.equal(doc.querySelector('.pre-footer'), null, `${slug}: no PreFooter`);

    const preloads = [...doc.querySelectorAll('head link[rel="preload"][as="font"]')].map((el) => el.getAttribute('href'));
    assert.deepEqual(preloads, ['/assets/fonts/schibsted-grotesk-latin.woff2'], slug);

    const blocks = [...doc.querySelectorAll('script[type="application/ld+json"]')].map((s) => JSON.parse(s.textContent));
    assert.equal(blocks.length, 1, slug);
    assert.equal(blocks[0]['@type'], 'CreativeWork', slug);
    assert.equal(blocks[0].headline, study.hero.h1, slug);
    assert.equal(blocks[0].description, study.meta.description, slug);
    assert.equal(/Review|AggregateRating/i.test(JSON.stringify(blocks[0])), false, slug);

    /* The page 08 file name itself carries the word, so only that URL is ignored. */
    const withoutOwnUrl = (text) => text.replaceAll('08-case-study-tecadvance-blog.html', '');
    assert.doesNotMatch(withoutOwnUrl(doc.querySelector('head').innerHTML), /tecadvance/i, `${slug}: employer in head`);
    assert.doesNotMatch(withoutOwnUrl(JSON.stringify(blocks[0])), /tecadvance/i, `${slug}: employer in JSON-LD`);
    if (slug !== '08-case-study-tecadvance-blog') {
      const clone = parse(html);
      if (slug === '05-case-study-personal') {
        const nextLink = clone.querySelector('main a[href="08-case-study-tecadvance-blog.html"]');
        assert.ok(nextLink, '05 must link to 08');
        nextLink.remove();
      }
      assert.doesNotMatch(textOf(clone.body), /tecadvance/i, `${slug}: employer outside 08`);
    }

    assert.doesNotMatch(cleanText(doc.body), /[–—]/, `${slug}: no em/en dashes`);
    assert.equal(doc.querySelectorAll('astro-island').length, 1, `${slug}: one Navbar island`);

    const slots = [...doc.querySelectorAll('main [role="img"]')];
    for (const slot of slots) {
      assert.match(slot.getAttribute('style') || '', /aspect-ratio:/, `${slug}: slot reserves aspect ratio`);
    }
    assert.equal(slots.length, 0, `${slug}: expected zero remaining NEEDED slots`);
  }
});
