/*
Program name : ported-text.test.mjs
Description  : Unit tests for gate 1: ported main text stays word for word.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-22

History
Date          Description                       Programmer name
2026-11-22    Initial Implementation            EPPE
2026-11-28    Extend agreed port rules          EPPE
2026-12-04    Test agreed corrections           EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mainText } from '../../scripts/gates/lib.mjs';
import { compareMain } from '../../scripts/gates/ported-text.mjs';
import { BOOKING_LABEL_BUILT, CONTACT_INTRO } from '../../src/site/agreed.mjs';

/* Wraps inner HTML in a page with a header, main and footer. */
const page = (inner) => `<html><body><header>Menu</header><main id="main">${inner}</main><footer>F</footer></body></html>`;
// A booking link carrying today's hidden screen-reader hint.
const hint = '<a href="https://cal.com/evan-exanes/30min">Schedule a call<span class="visually-hidden"> (opens a booking calendar in a pop-up or a new tab)</span></a>';
// Today's Home, reduced to the first-year heading block and the work list right after it.
const home = { homeHtml: page('<section id="work"><div class="section-head work-sub" id="first-year"><h3>Where I started: first-year code</h3></div><div class="work-list"><h4>MotoPulse</h4></div></section>') };
// The same first-year words, moved onto About as an agreed block.
const started = '<section data-agreed="where-i-started"><div id="first-year"><h2>Where I started: first-year code</h2></div><div class="work-list"><h3>MotoPulse</h3></div></section>';
// The dated line that opens page 11, as an agreed block.
const dated = '<p class="dated-note" data-agreed="page-11-dated-line">Measured on the previous version of this site, 5 October 2026.</p>';

test('main text ignores comments, scripts and spacing between tags', () => {
  assert.equal(mainText(page('<!-- note --><p>One\n   two</p><p>three</p><script>x()</script>')), 'One two three');
});
test('identical main passes', () => {
  assert.equal(compareMain(page('<p>Same</p>'), page('<p>Same</p>'), '02-case-study-corporate').ok, true);
});
test('a changed word fails and says where', () => {
  const r = compareMain(page('<p>Fast sites</p>'), page('<p>Quick sites</p>'), '02-case-study-corporate');
  assert.equal(r.ok, false);
  assert.match(r.detail, /Fast|Quick/);
});
test('the booking hint and Cal.com label may change only to the agreed wording', () => {
  const updated = hint
    .replace('in a pop-up or a new tab', 'in a new tab')
    .replace('Schedule a call', BOOKING_LABEL_BUILT);
  assert.equal(compareMain(page(hint), page(updated), '02-case-study-corporate').ok, true);
  assert.equal(compareMain(page(hint), page(hint.replace('pop-up', 'modal')), '02-case-study-corporate').ok, false);
  assert.equal(compareMain(page('<p>Schedule a call today</p>'), page(`<p>${BOOKING_LABEL_BUILT} today</p>`), '02-case-study-corporate').ok, false);
});
test('closing-cta may be stripped from ported pages, and Contact swaps intro', () => {
  const live = page('<p>Body</p><section class="closing-cta"><p>Closing</p></section>');
  assert.equal(compareMain(live, page('<p>Body</p>'), '02-case-study-corporate').ok, true);
  const liveContact = page('<p class="hero-support">Old contact intro</p>');
  const builtContact = page(`<p class="hero-support" data-agreed="contact-intro">${CONTACT_INTRO}</p>`);
  assert.equal(compareMain(liveContact, builtContact, '07-contact').ok, true);
  assert.equal(compareMain(liveContact, builtContact.replace(CONTACT_INTRO, 'Wrong intro'), '07-contact').ok, false);
  assert.equal(compareMain(liveContact, builtContact, '02-case-study-corporate').ok, false);
});
test('an agreed block passes only on its own page', () => {
  const built = page(`<p>Same</p>${started}`);
  assert.equal(compareMain(page('<p>Same</p>'), built, '06-about', home).ok, true);
  assert.equal(compareMain(page('<p>Same</p>'), built, '02-case-study-corporate', home).ok, false);
});
test('an unknown agreed id fails', () => {
  assert.equal(compareMain(page('<p>A</p>'), page('<p>A</p><p data-agreed="sneaky">B</p>'), '07-contact').ok, false);
});
test("About must carry Home's first-year block, word for word", () => {
  assert.equal(compareMain(page('<p>Same</p>'), page('<p>Same</p>'), '06-about', home).ok, false);
  assert.equal(compareMain(page('<p>Same</p>'), page(`<p>Same</p>${started.replace('MotoPulse', 'MotoPulse 2')}`), '06-about', home).ok, false);
});
test('page 11 must open with the dated line, word for word', () => {
  assert.equal(compareMain(page('<h1>SEO</h1>'), page(`${dated}<h1>SEO</h1>`), '11-case-study-seo').ok, true);
  assert.equal(compareMain(page('<h1>SEO</h1>'), page('<h1>SEO</h1>'), '11-case-study-seo').ok, false);
  assert.equal(compareMain(page('<h1>SEO</h1>'), page(`${dated.replace('5 October', '6 October')}<h1>SEO</h1>`), '11-case-study-seo').ok, false);
});
// A correction swaps one agreed wording; any other change, or a wording no longer there, still fails.
test('an agreed correction replaces only its own wording, and a stale one fails', () => {
  const ctx = { corrections: { '05-case-study-personal': [['six bars', 'six names']] } };
  const live = page('<p>It has six bars today</p>');
  const run = (a, b) => compareMain(a, page(b), '05-case-study-personal', ctx).ok;
  assert.equal(run(live, '<p>It has six names today</p>'), true);
  assert.equal(run(live, '<p>It has six names now</p>'), false);
  assert.equal(run(page('<p>Nothing</p>'), '<p>Nothing</p>'), false);
});
