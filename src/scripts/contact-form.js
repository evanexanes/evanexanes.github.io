/*
Program name : contact-form.js
Description  : Normalizes website addresses and sends the free site check form without leaving the page.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-26

History
Date          Description                       Programmer name
2026-11-26    Initial Implementation            EPPE
2026-11-28    Replace em dash in thanks copy    EPPE
2026-12-10    Add normalizeWebsite and states   EPPE
*/

const DEFAULT_SENDING = 'Sending...';
const DEFAULT_SUCCESS =
  'Thanks, your request has been sent. I will inspect your site and email your readings within 2 working days.';
const DEFAULT_ERROR =
  'Sorry, that did not send. Your text is still in the boxes above so nothing was lost. Please email me directly at exanesevan@gmail.com.';
const DEFAULT_ERR_WEBSITE = 'Please enter your website address.';

/* Accepts domains with or without https:// and rejects spaces or invalid hostnames. */
export function normalizeWebsite(raw) {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed || /\s/.test(trimmed)) return null;
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  let url;
  try {
    url = new URL(candidate);
  } catch {
    return null;
  }
  if (!['http:', 'https:'].includes(url.protocol)) return null;
  const host = url.hostname;
  if (!host || host.startsWith('.') || host.endsWith('.') || host.includes('..')) return null;
  if (!/\.[a-z]{2,}$/i.test(host)) return null;
  if (url.pathname === '/' && !trimmed.endsWith('/') && !url.search && !url.hash) {
    return `${url.protocol}//${url.host}`;
  }
  return url.toString();
}

/* Submits contact form via AJAX, validating website URLs and keeping entered values if sending fails. */
export function initContactForm(doc = typeof document !== 'undefined' ? document : undefined, fetchImpl) {
  if (!doc || !fetchImpl) return;

  const form = doc.getElementById('contact-form');
  const status = doc.getElementById('form-status');
  if (!form || !status) return;

  const button = form.querySelector('button[type="submit"]');
  const buttonLabel = button?.textContent || '';
  const websiteField = form.querySelector('[name="website"]');
  const websiteErr = doc.getElementById('cf-website-err');

  const msgSending = form.dataset?.sending || DEFAULT_SENDING;
  const msgSuccess = form.dataset?.success || DEFAULT_SUCCESS;
  const msgError = form.dataset?.error || DEFAULT_ERROR;
  const msgErrWebsite = form.dataset?.errWebsite || DEFAULT_ERR_WEBSITE;
  let sending = false;

  /* Shows a form status message under the form and moves keyboard focus to it. */
  function showStatus(message, state) {
    status.textContent = message;
    if (status.dataset) status.dataset.state = state;
    status.hidden = false;
    status.setAttribute('tabindex', '-1');
    status.focus();
  }

  /* Shows or clears inline error text on the website address field. */
  function setWebsiteError(message) {
    if (!websiteField) return;
    if (message) {
      websiteField.setAttribute('aria-invalid', 'true');
      if (websiteErr) {
        websiteErr.textContent = message;
        websiteErr.hidden = false;
      }
      websiteField.focus();
    } else {
      websiteField.removeAttribute('aria-invalid');
      if (websiteErr) {
        websiteErr.textContent = '';
        websiteErr.hidden = true;
      }
    }
  }

  websiteField?.addEventListener('input', () => setWebsiteError(''));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (sending) return;

    const FormDataClass = doc.defaultView ? doc.defaultView.FormData : FormData;
    const payload = new FormDataClass(form);

    if (websiteField) {
      const normalized = normalizeWebsite(websiteField.value);
      if (!normalized) {
        setWebsiteError(msgErrWebsite);
        return;
      }
      setWebsiteError('');
      payload.set('website', normalized);
    }

    sending = true;
    if (button) {
      button.disabled = true;
      button.textContent = msgSending;
    }

    fetchImpl(form.action, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: payload,
    })
      .then((r) => r.json())
      .then((data) => {
        if (data && data.success) {
          form.reset();
          setWebsiteError('');
          showStatus(msgSuccess, 'success');
        } else {
          showStatus(msgError, 'error');
        }
      })
      .catch(() => {
        showStatus(msgError, 'error');
      })
      .finally(() => {
        sending = false;
        if (button) {
          button.disabled = false;
          button.textContent = buttonLabel;
        }
      });
  });
}
