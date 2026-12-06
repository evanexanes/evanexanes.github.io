/*
Program name : case-studies-data.test.mjs
Description  : Checks the caseStudies data module: 8 unique slugs, shapes, employer scope and copy hygiene.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-06

History
Date          Description                       Programmer name
2026-12-06    Initial Implementation            EPPE
2026-12-07    Squash for launch                 EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CASE_STUDY_PAGES } from '../../src/site/pages.mjs';
import { caseStudies, getCaseStudy, caseStudyCta, caseStudyFooter } from '../../src/data/caseStudies.js';
import { homeCopy } from '../../src/data/homeCopy.js';

/* Collects every string inside a value, however deeply nested. */
const strings = (value) =>
  typeof value === 'string'
    ? [value]
    : value && typeof value === 'object'
      ? Object.values(value).flatMap(strings)
      : [];

test('caseStudies has 8 unique slugs matching the CASE_STUDY_PAGES file stems', () => {
  assert.equal(caseStudies.length, 8);
  const slugs = caseStudies.map((item) => item.slug);
  assert.equal(new Set(slugs).size, 8);
  assert.deepEqual(slugs, CASE_STUDY_PAGES);
  for (const slug of slugs) {
    assert.equal(getCaseStudy(slug).slug, slug);
  }
  assert.throws(() => getCaseStudy('not-a-case-study'), /Unknown case study slug/);
});

test('every case study defines all required sections and unique array slugs', () => {
  for (const study of caseStudies) {
    for (const key of ['meta', 'hero', 'proof', 'value', 'compare', 'how', 'closer']) {
      assert.equal(typeof study[key], 'object', `${study.slug}.${key}`);
      assert.ok(strings(study[key]).length > 0, `${study.slug}.${key}`);
    }
    const arrays = {
      'hero.links': study.hero.links,
      'proof.facts': study.proof.facts,
      'value.shots': study.value.shots,
      'compare.metrics': study.compare.metrics,
    };
    if (study.hero.benefits) arrays['hero.benefits'] = study.hero.benefits;
    if (study.value.items) arrays['value.items'] = study.value.items;
    if (study.hero.visual.workflow) {
      arrays['workflow.steps'] = study.hero.visual.workflow.steps;
      arrays['workflow.facts'] = study.hero.visual.workflow.facts;
    }
    if (study.compare.visual.panel) {
      arrays['resultsPanel.rows'] = study.compare.visual.panel.rows;
    }

    for (const [name, list] of Object.entries(arrays)) {
      const itemSlugs = list.map((entry) => entry.slug);
      assert.ok(itemSlugs.every(Boolean), `${study.slug}.${name}`);
      assert.equal(new Set(itemSlugs).size, itemSlugs.length, `${study.slug}.${name}`);
    }
  }
});

test('shared CTA and footer match approved Denim copy', () => {
  assert.equal(caseStudyCta.button, 'Book a 30-minute call');
  assert.deepEqual(
    caseStudyFooter.links.map((l) => l.label),
    homeCopy.footer.links.map((l) => l.label),
  );
});

test('employer name stays out of all metadata and non-08 studies except 05 next link', () => {
  for (const study of caseStudies) {
    for (const s of strings(study.meta)) {
      assert.doesNotMatch(s, /tecadvance/i, `${study.slug} meta: ${s}`);
    }
    if (study.slug !== '08-case-study-tecadvance-blog') {
      const withoutNext = {
        ...study,
        closer: {
          ...study.closer,
          next: study.slug === '05-case-study-personal' ? undefined : study.closer.next,
        },
      };
      for (const s of strings(withoutNext)) {
        assert.doesNotMatch(s, /tecadvance/i, `${study.slug}: ${s}`);
      }
    }
  }
});

test('caseStudies copy has zero em/en dashes and zero phone numbers', () => {
  const text = strings([caseStudies, caseStudyCta]).filter(
    (s) => !/^(https?:|mailto:|assets\/|\.\/)/.test(s),
  );
  for (const s of text) {
    assert.doesNotMatch(s, /[–—]/, s);
    assert.doesNotMatch(s, /\+?\d[\d\s-]{7,}/, s);
  }
});
