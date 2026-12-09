/*
Program name : json-ld.test.mjs
Description  : Unit tests for the structured-data gate (gate 4).
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-26

History
Date          Description                       Programmer name
2026-11-26    Initial Implementation            EPPE
2026-11-26    Test FAQPage without questions    EPPE
2026-11-28    14 pages in makeDist            EPPE
2026-11-28    Services Service and Offer      EPPE
2026-12-06    15 pages in makeDist            EPPE
2026-12-07    Squash for launch                 EPPE
2026-12-10    Require FAQPage except privacy  EPPE
2026-12-10    Require BlogPosting on blog/*   EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { jsonLdBlocks, typesIn, checkJsonLd } from '../../scripts/gates/json-ld.mjs';
import { SITE } from '../../src/site/address.mjs';
import { SITEMAP_PAGES } from '../../src/site/pages.mjs';

/* A page with one JSON-LD script per block and the given main. */
const html = (blocks, main = '') => `<html><head>${blocks.map((b) => `<script type="application/ld+json">${JSON.stringify(b)}</script>`).join('')}</head><body><main>${main}</main></body></html>`;

/* An FAQPage block with one question and its answer. */
const faq = (name, text) => ({ '@type': 'FAQPage', mainEntity: [{ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } }] });

/* An About page whose Person carries the given extra properties. */
const about = (extra = {}) => html([{ '@type': 'ProfilePage', mainEntity: { '@type': 'Person', ...extra } }]);

/* The gate's command, as a file path. */
const GATE = fileURLToPath(new URL('../../scripts/gates/json-ld.mjs', import.meta.url));

/* Runs the gate's command with the given arguments and returns its exit code and output. */
const runGate = (...args) => {
  const r = spawnSync(process.execPath, [GATE, ...args], { encoding: 'utf8' });
  return { code: r.status, out: `${r.stdout}${r.stderr}` };
};

/* Writes a throwaway dist folder holding the fifteen sitemap pages, each valid, then the
   extra files (path: content, where null leaves that page out). Returns its path. */
const makeDist = (extra = {}) => {
  const dir = mkdtempSync(join(tmpdir(), 'json-ld-'));
  const q = faq('Is this covered?', 'Yes.');
  const qMain = '<details name="faq"><summary>Is this covered?</summary><p>Yes.</p></details>';
  const files = {
    'index.html': html([{ '@type': 'WebSite' }, { '@type': 'Person' }, q], qMain),
    'services.html': html([{ '@type': 'Service', offers: { '@type': 'Offer', price: '600', priceCurrency: 'USD' } }, q], qMain),
    '06-about.html': html([{ '@type': 'ProfilePage', mainEntity: { '@type': 'Person' } }, q], qMain),
    '07-contact.html': html([faq('Do you work remotely?', 'Yes.')], '<h3>Do you work remotely?</h3><p>Yes.</p>'),
    'privacy.html': html([], '<p>Privacy notice.</p>'),
  };
  for (const slug of SITEMAP_PAGES) {
    files[`${slug}.html`] ??= slug.startsWith('blog/')
      ? html([{ '@type': 'BlogPosting' }, q], `<p>Article content.</p>${qMain}`)
      : html([q], `<p>Page content.</p>${qMain}`);
  }
  Object.assign(files, extra);
  for (const [path, content] of Object.entries(files)) {
    if (content === null) continue;
    mkdirSync(join(dir, path, '..'), { recursive: true });
    writeFileSync(join(dir, path), content);
  }
  return dir;
};

// Reading the blocks.

test('broken JSON says so, and the page check reports it instead of throwing', () => {
  assert.throws(() => jsonLdBlocks('<script type="application/ld+json">{oops</script>'), /json-ld parse/);
  const page = html([]).replace('</head>', '<script type="application/ld+json">{oops</script></head>');
  assert.match(checkJsonLd('index', page).join(), /json-ld parse/);
});

test('only JSON-LD scripts are read, wherever they sit, in page order', () => {
  const page = '<html><head><script type="application/ld+json">{"@type":"WebSite"}</script><script>var x = {oops;</script></head>'
    + '<body><main></main><footer></footer><script type="application/ld+json">{"@type":"Person"}</script></body></html>';
  assert.deepEqual(jsonLdBlocks(page), [{ '@type': 'WebSite' }, { '@type': 'Person' }]);
});

test('typesIn finds every @type at any depth, in @graph and in type lists, without the schema.org prefix', () => {
  const found = typesIn([{ '@graph': [{ '@type': ['Person', 'schema:Patient'] }, { a: { b: [{ '@type': 'https://schema.org/Review' }] } }] }]);
  assert.deepEqual([...found].sort(), ['Patient', 'Person', 'Review']);
});

// The types each page needs.

test('Home needs WebSite, Person and FAQPage', () => {
  const q = faq('Is this covered?', 'Yes.');
  const qMain = '<p>Is this covered? Yes.</p>';
  assert.deepEqual(checkJsonLd('index', html([{ '@type': 'WebSite' }, { '@type': 'Person' }, q], qMain)), []);
  assert.match(checkJsonLd('index', html([{ '@type': 'WebSite' }, q], qMain)).join(), /Person/);
  assert.match(checkJsonLd('index', html([{ '@type': 'Person' }, q], qMain)).join(), /WebSite/);
  assert.match(checkJsonLd('index', html([{ '@type': 'WebSite' }, { '@type': 'Person' }])).join(), /FAQPage/);
});

test('About needs a ProfilePage whose mainEntity is a Person, inline or by @id, plus FAQPage', () => {
  const q = faq('Is this covered?', 'Yes.');
  const qMain = '<p>Is this covered? Yes.</p>';
  assert.deepEqual(checkJsonLd('06-about', html([{ '@type': 'ProfilePage', mainEntity: { '@type': 'Person' } }, q], qMain)), []);
  assert.deepEqual(checkJsonLd('06-about', html([{ '@type': 'Person', '@id': '#me' }, { '@type': 'ProfilePage', mainEntity: { '@id': '#me' } }, q], qMain)), []);
  assert.deepEqual(checkJsonLd('06-about', html([{ '@graph': [{ '@type': 'ProfilePage', mainEntity: { '@id': '#me' } }, { '@type': 'Person', '@id': '#me' }] }, q], qMain)), []);
  assert.match(checkJsonLd('06-about', html([{ '@type': 'ProfilePage', mainEntity: { '@id': '#me' } }, q], qMain)).join(), /ProfilePage/);
  assert.match(checkJsonLd('06-about', html([{ '@type': 'ProfilePage', mainEntity: { '@type': 'Organization' } }, q], qMain)).join(), /ProfilePage/);
  assert.match(checkJsonLd('06-about', html([{ '@type': 'Person' }, q], qMain)).join(), /ProfilePage/);
  assert.match(checkJsonLd('06-about', about()).join(), /FAQPage/);
});

test('Contact needs a FAQPage', () => {
  assert.match(checkJsonLd('07-contact', html([], '<p>Write to me.</p>')).join(), /FAQPage/);
});

test('Services needs a Service, an Offer of USD 600 and FAQPage', () => {
  const q = faq('Is this covered?', 'Yes.');
  const qMain = '<p>Is this covered? Yes.</p>';
  const validOffer = { '@type': 'Offer', price: '600', priceCurrency: 'USD' };
  assert.deepEqual(checkJsonLd('services', html([{ '@type': 'Service', offers: validOffer }, q], qMain)), []);
  assert.deepEqual(checkJsonLd('services', html([{ '@graph': [{ '@type': 'Service' }, { '@type': 'Offer', price: 600, priceCurrency: 'USD' }] }, q], qMain)), []);
  assert.match(checkJsonLd('services', html([validOffer, q], qMain)).join(), /Service/);
  assert.match(checkJsonLd('services', html([{ '@type': 'Service' }, q], qMain)).join(), /Offer/);
  assert.match(checkJsonLd('services', html([{ '@type': 'Service', offers: { '@type': 'Offer', price: '500', priceCurrency: 'USD' } }, q], qMain)).join(), /Offer/);
  assert.match(checkJsonLd('services', html([{ '@type': 'Service', offers: { '@type': 'Offer', price: '600', priceCurrency: 'PHP' } }, q], qMain)).join(), /Offer/);
  assert.match(checkJsonLd('services', html([{ '@type': 'Service', offers: validOffer }])).join(), /FAQPage/);
});

test('every case study needs FAQPage, while Privacy needs no structured data', () => {
  assert.match(checkJsonLd('02-case-study-corporate', html([], '<p>A case study.</p>')).join(), /FAQPage/);
  assert.deepEqual(checkJsonLd('privacy', html([], '<p>Privacy notice.</p>')), []);
});

// No review or rating claims.

test('a Review or AggregateRating fails at any depth, as a type, an IRI, a subtype or a property', () => {
  assert.match(checkJsonLd('06-about', about({ review: { '@type': 'Review' } })).join(), /Review/);
  assert.match(checkJsonLd('06-about', about({ subjectOf: [{ '@type': 'https://schema.org/AggregateRating' }] })).join(), /AggregateRating/);
  assert.match(checkJsonLd('06-about', about({ subjectOf: { '@type': 'UserReview' } })).join(), /UserReview/);
  assert.match(checkJsonLd('06-about', about({ aggregateRating: { ratingValue: 5 } })).join(), /aggregateRating/);
});

// The FAQ must be what the page shows.

test('FAQ questions and answers must be visible on the page', () => {
  const shown = '<details><summary><h3>Do you work remotely?</h3></summary><p>Yes, from Metro Manila.</p></details>';
  assert.deepEqual(checkJsonLd('07-contact', html([faq('Do you work remotely?', 'Yes, from Metro Manila.')], shown)), []);
  assert.match(checkJsonLd('07-contact', html([faq('Do you work remotely?', 'Yes, from Metro Manila.')], '<p>No FAQ here.</p>')).join(), /remotely/);
  assert.match(checkJsonLd('07-contact', html([faq('Do you work remotely?', 'Yes, from Cebu.')], shown)).join(), /Cebu/);
  assert.match(checkJsonLd('07-contact', html([{ '@type': 'FAQPage', mainEntity: [{ '@type': 'Question', name: 'Do you work remotely?' }] }], shown)).join(), /answer/);
});

test('an FAQPage with no questions, or with an entry that is not a question, fails', () => {
  assert.match(checkJsonLd('07-contact', html([{ '@type': 'FAQPage' }], '<p>Write to me.</p>')).join(), /no questions/);
  assert.match(checkJsonLd('07-contact', html([{ '@type': 'FAQPage', mainEntity: [] }], '<p>Write to me.</p>')).join(), /no questions/);
  assert.match(checkJsonLd('07-contact', html([{ '@type': 'FAQPage', mainEntity: ['Do you work remotely?'] }], '<p>Do you work remotely?</p>')).join(), /not a question/);
});

test('inline markup on the page does not hide a visible question or answer', () => {
  const shown = '<details><summary><h3>Do you do the <abbr>SEO</abbr> too, or only the <em>build</em>?</h3></summary>'
    + '<p>Both, and I would rather not <a href="#form">separate them</a>.</p></details>';
  assert.deepEqual(checkJsonLd('07-contact', html([faq('Do you do the SEO too, or only the build?', 'Both, and I would rather not separate them.')], shown)), []);
});

test('an FAQPage on any page is held to the same rule, and a page without <main> is reported', () => {
  assert.match(checkJsonLd('03-case-study-blog', html([faq('Is it fast?', 'Yes.')], '<p>A case study.</p>')).join(), /Is it fast\?/);
  const noMain = `<html><head><script type="application/ld+json">${JSON.stringify(faq('Is it fast?', 'Yes.'))}</script></head><body><p>Is it fast? Yes.</p></body></html>`;
  assert.match(checkJsonLd('07-contact', noMain).join(), /main/);
});

// Every address of the site's own is at SITE.

test('an address at the site address passes, and SITE is the default', () => {
  const q = faq('Do you work remotely?', 'Yes.');
  assert.deepEqual(checkJsonLd('06-about', html([{ '@type': 'ProfilePage', url: `${SITE}/06-about.html`, mainEntity: { '@type': 'Person', '@id': `${SITE}/#person` } }, q], '<p>Do you work remotely? Yes.</p>')), []);
});

test('after a domain move, an address on the old origin fails', () => {
  const q = faq('Do you work remotely?', 'Yes.');
  const qMain = '<p>Do you work remotely? Yes.</p>';
  const page = html([{ '@type': 'ProfilePage', url: 'https://evanexanes.github.io/06-about.html', mainEntity: { '@type': 'Person' } }, q], qMain);
  assert.match(checkJsonLd('06-about', page, 'https://evanexanes.com').join(), /github\.io\/06-about/);
  assert.deepEqual(checkJsonLd('06-about', page, 'https://evanexanes.github.io'), []);
});

test("an address on another of the site's hosts, over http, or without a scheme fails", () => {
  const site = 'https://evanexanes.github.io';
  const q = faq('Is this covered?', 'Yes.');
  const qMain = '<p>Is this covered? Yes.</p>';
  for (const url of ['https://evanexanes.com/06-about.html', 'http://evanexanes.github.io/06-about.html', '//evanexanes.github.io/06-about.html', 'https://www.evanexanes.com/']) {
    assert.equal(checkJsonLd('06-about', html([{ '@type': 'ProfilePage', url, mainEntity: { '@type': 'Person' } }, q], qMain), site).length, 1, url);
  }
  const sentence = html([{ '@type': 'ProfilePage', description: 'Moved to https://evanexanes.com.', mainEntity: { '@type': 'Person' } }, q], qMain);
  assert.equal(checkJsonLd('06-about', sentence, site).length, 1);
});

test('strings at any depth are checked; the repo link and other hosts are not site addresses', () => {
  const site = 'https://evanexanes.github.io';
  const ok = { '@type': 'Person', sameAs: ['https://github.com/evanexanes/evanexanes.github.io', 'https://www.linkedin.com/in/someone/', 'mailto:someone@example.org'] };
  const q = faq('Is this covered?', 'Yes.');
  const qMain = '<p>Is this covered? Yes.</p>';
  assert.deepEqual(checkJsonLd('index', html([{ '@type': 'WebSite' }, ok, q], qMain), site), []);
  const nested = { '@type': 'Person', sameAs: ['https://github.com/evanexanes', { url: 'https://evanexanes.com/#person' }] };
  assert.match(checkJsonLd('index', html([{ '@type': 'WebSite' }, nested, q], qMain), site).join(), /evanexanes\.com\/#person/);
});

// The command.

test('blog article pages require BlogPosting schema', () => {
  const q = faq('Is this covered?', 'Yes.');
  const qMain = '<details name="faq"><summary>Is this covered?</summary><p>Yes.</p></details>';
  const missing = html([q], qMain);
  assert.match(checkJsonLd('blog/sample-post', missing).join(), /missing required type "BlogPosting"/);
  const valid = html([{ '@type': 'BlogPosting' }, q], qMain);
  assert.deepEqual(checkJsonLd('blog/sample-post', valid), []);
});

test('the command passes a good build and fails a bad page anywhere under dist, or a missing one', () => {
  const good = runGate('--dist', makeDist());
  assert.equal(good.code, 0, good.out);
  assert.match(good.out, /^json-ld: 19 pages, 0 problems$/m);

  const bad = runGate('--dist', makeDist({ 'notes/extra.html': html([{ '@type': 'Review' }, faq('Is this covered?', 'Yes.')], '<p>Is this covered? Yes.</p>') }));
  assert.equal(bad.code, 1, bad.out);
  assert.match(bad.out, /^FAIL notes\/extra: .*Review/m);
  assert.match(bad.out, /^json-ld: 20 pages, 1 problems?$/m);

  const missing = runGate('--dist', makeDist({ '07-contact.html': null }));
  assert.equal(missing.code, 1, missing.out);
  assert.match(missing.out, /^FAIL 07-contact: /m);
});

test('the command prints its usage and exits 1 on a bad option', () => {
  for (const args of [['--dist'], ['--nope']]) {
    const r = runGate(...args);
    assert.equal(r.code, 1, r.out);
    assert.match(r.out, /usage: node scripts\/gates\/json-ld\.mjs/);
  }
});
