/*
Program name : contact.js
Description  : Contact form validation and Web3Forms submission helper.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-05

History
Date          Description                       Programmer name
2026-12-05    Initial Implementation            EPPE
*/

import { homeCopy } from '../data/homeCopy.js';

/* Public Web3Forms access key shared with the existing Contact page. */
export const WEB3FORMS_KEY = 'dae31f1c-c049-45db-a905-1a70c41cd405';

/* Pattern requiring non-space characters around @ and a domain dot. */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* Validates contact form inputs and returns deck error messages keyed by field. */
export function validateContact({ name, email, message } = {}) {
  const errors = {};

  if (!String(name ?? '').trim()) {
    errors.name = homeCopy.form.errName;
  }
  if (!EMAIL_PATTERN.test(String(email ?? '').trim())) {
    errors.email = homeCopy.form.errEmail;
  }
  if (!String(message ?? '').trim()) {
    errors.message = homeCopy.form.errMessage;
  }

  return errors;
}

/* Posts form fields to Web3Forms as JSON and resolves to ok true or false without throwing. */
export async function sendContact(fields, accessKey = WEB3FORMS_KEY, fetchImpl = globalThis.fetch) {
  try {
    const response = await fetchImpl('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        ...fields,
        access_key: accessKey,
        from_name: 'Portfolio contact form',
      }),
    });

    if (!response.ok) {
      return { ok: false };
    }

    const data = await response.json();
    return { ok: Boolean(data && data.success === true) };
  } catch {
    return { ok: false };
  }
}
