/*
Program name : faq.test.mjs
Description  : Checks the FAQPage JSON-LD builder for the shared FAQ part.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { faqJsonLd } from '../../src/site/faq.mjs';

/* Builds n sample FAQ items. */
const items = (n) => Array.from({ length: n }, (_, i) => ({ q: `Question ${i + 1}?`, a: `Answer ${i + 1}.` }));

test('faqJsonLd builds one Question per item', () => {
  const input = [...items(2), { q: 'Last?', a: 'Yes.', link: { text: 'See the steps', href: '/services.html#steps' } }];
  const data = JSON.parse(faqJsonLd(input));
  assert.equal(data['@type'], 'FAQPage');
  assert.equal(data.mainEntity.length, 3);
  data.mainEntity.forEach((entity, i) => {
    assert.equal(entity['@type'], 'Question');
    assert.equal(entity.name, input[i].q);
    assert.equal(entity.acceptedAnswer['@type'], 'Answer');
  });
  assert.equal(data.mainEntity[0].acceptedAnswer.text, 'Answer 1.');
  assert.equal(data.mainEntity[2].acceptedAnswer.text, 'Yes. See the steps');
});

test('faqJsonLd rejects fewer than 3 or more than 5', () => {
  assert.throws(() => faqJsonLd(items(2)), RangeError);
  assert.throws(() => faqJsonLd(items(6)), RangeError);
  assert.doesNotThrow(() => faqJsonLd(items(3)));
  assert.doesNotThrow(() => faqJsonLd(items(5)));
});
