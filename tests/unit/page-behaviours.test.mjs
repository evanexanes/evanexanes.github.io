/*
Program name : page-behaviours.test.mjs
Description  : Unit tests for certificates, website normalization and contact form states.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-26

History
Date          Description                       Programmer name
2026-11-26    Initial Implementation            EPPE
2026-11-28    Update thanks message assertion   EPPE
2026-12-06    Drop the unused stats tests       EPPE
2026-12-07    Squash for launch                 EPPE
2026-12-10    FAQ closes natively, test gone    EPPE
2026-12-10    Drop map test, test website URL   EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Window } from 'happy-dom';
import { SITE } from '../../src/site/address.mjs';
import { siteCopy } from '../../src/data/siteCopy.js';
import { contactCopy } from '../../src/data/contactCopy.js';
import { initCertificates } from '../../src/scripts/certificates.js';
import { initContactForm, normalizeWebsite } from '../../src/scripts/contact-form.js';

/* Element identity. assert.equal on two happy-dom nodes walks the whole tree when it fails (47 s measured). */
const same = (a, b, msg) => assert.ok(a === b, msg);
/* Lets pending promises and zero-delay timers finish. */
const settle = () => new Promise((r) => setTimeout(r, 0));
/* A happy-dom window at `url` whose body holds `html`. */
function dom(html, url = `${SITE}/`) { const win = new Window({ url }); win.document.body.innerHTML = html; return win; }

const footerEmail = siteCopy.footer.links.find((l) => l.href.startsWith('mailto:'))?.href.replace('mailto:', '');

test('a subject tile opens the full certificate list', () => {
  const win = dom('<a class="cert-topic" href="#cert-programming">Programming</a><details id="cert-list"><summary>Show all 33 certificates</summary><div id="cert-programming"></div></details>');
  initCertificates(win.document, win);
  win.document.querySelector('.cert-topic').click();
  assert.equal(win.document.getElementById('cert-list').open, true);
});

test('arriving with #cert-… in the address, or moving to one, opens the list', () => {
  const list = '<details id="cert-list"><summary>Show all 33 certificates</summary><div id="cert-programming"></div></details><p id="elsewhere"></p>';
  const arrived = dom(list, `${SITE}/06-about.html#cert-programming`);
  initCertificates(arrived.document, arrived);
  assert.equal(arrived.document.getElementById('cert-list').open, true);
  const moved = dom(list, `${SITE}/06-about.html#elsewhere`);
  initCertificates(moved.document, moved);
  assert.equal(moved.document.getElementById('cert-list').open, false);
  moved.location.hash = '#cert-programming';
  moved.dispatchEvent(new moved.Event('hashchange'));
  assert.equal(moved.document.getElementById('cert-list').open, true);
});

test('normalizeWebsite accepts bare domains with or without https and rejects invalid strings', () => {
  assert.equal(normalizeWebsite('mysite.com'), 'https://mysite.com');
  assert.equal(normalizeWebsite('  mysite.com/services  '), 'https://mysite.com/services');
  assert.equal(normalizeWebsite('https://example.co.uk/about'), 'https://example.co.uk/about');
  assert.equal(normalizeWebsite('not a site'), null);
  assert.equal(normalizeWebsite('localhost'), null);
  assert.equal(normalizeWebsite(''), null);
});

/* Builds the contact form DOM wired to a fake fetch. */
function form(fetchImpl, website = 'mysite.com') {
  const win = dom(`<form id="contact-form" action="https://api.web3forms.com/submit" method="post">
    <input id="cf-name" name="name" required />
    <input id="cf-email" name="email" type="email" required />
    <input id="cf-website" name="website" type="text" inputmode="url" required />
    <p id="cf-website-err" role="alert" hidden></p>
    <textarea id="cf-message" name="message"></textarea>
    <button type="submit">Request a free site check</button>
  </form><p id="form-status" role="status" hidden></p>`);
  win.document.getElementById('cf-name').value = 'Alex';
  win.document.getElementById('cf-email').value = 'alex@example.com';
  win.document.getElementById('cf-website').value = website;
  win.document.getElementById('cf-message').value = 'Hello';
  initContactForm(win.document, fetchImpl);
  return win;
}

/* Fires a cancelable submit on the form. */
const submit = (win) => win.document.getElementById('contact-form').dispatchEvent(new win.Event('submit', { cancelable: true }));

/* The status line: checks it is shown and has focus, then returns its text. */
function status(win) {
  const el = win.document.getElementById('form-status');
  assert.equal(el.hidden, false);
  same(win.document.activeElement, el, 'focus');
  return el.textContent;
}

test('a failed send keeps the message and names the email fallback', async () => {
  const win = form(() => Promise.reject(new Error('offline')));
  submit(win);
  await settle();
  assert.equal(win.document.querySelector('textarea').value, 'Hello');
  assert.equal(win.document.querySelector('[name="website"]').value, 'mysite.com');
  assert.equal(win.document.querySelector('button').disabled, false);
  const text = status(win);
  assert.match(text, /^Sorry, that did not send\./);
  assert.ok(footerEmail && text.includes(footerEmail), `error fallback must include ${footerEmail}`);
});

test('a reply without success counts as a failed send', async () => {
  const win = form(() => Promise.resolve({ json: () => Promise.resolve({ success: false }) }));
  submit(win);
  await settle();
  assert.equal(win.document.querySelector('textarea').value, 'Hello');
  const text = status(win);
  assert.match(text, /^Sorry, that did not send\./);
  assert.ok(footerEmail && text.includes(footerEmail));
});

test('a second submit while sending sends nothing more', async () => {
  let calls = 0;
  const win = form(() => { calls += 1; return new Promise(() => {}); });
  submit(win);
  submit(win);
  await settle();
  assert.equal(calls, 1);
});

test('an invalid website blocks sending and marks the website field invalid', async () => {
  let calls = 0;
  const win = form(() => { calls += 1; return Promise.resolve({ json: () => Promise.resolve({ success: true }) }); }, 'not a site');
  submit(win);
  await settle();
  assert.equal(calls, 0);
  const siteInput = win.document.querySelector('[name="website"]');
  const errEl = win.document.getElementById('cf-website-err');
  assert.equal(siteInput.getAttribute('aria-invalid'), 'true');
  assert.equal(errEl.hidden, false);
  assert.ok(errEl.textContent.trim().length > 0);
  same(win.document.activeElement, siteInput, 'focus returns to invalid website field');
});

test('a confirmed send resets the form, normalizes the website and says thanks', async () => {
  let postedBody;
  const win = form((_url, opts) => {
    postedBody = opts.body;
    return Promise.resolve({ json: () => Promise.resolve({ success: true }) });
  });
  submit(win);
  await settle();
  assert.equal(postedBody.get('website'), 'https://mysite.com');
  assert.equal(win.document.querySelector('textarea').value, '');
  assert.equal(win.document.querySelector('[name="website"]').value, '');
  assert.equal(status(win), contactCopy.form.success);
});
