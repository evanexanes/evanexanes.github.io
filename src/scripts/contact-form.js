/*
Program name : contact-form.js
Description  : Sends the contact form without leaving the page.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-26

History
Date          Description                       Programmer name
2026-11-26    Initial Implementation            EPPE
2026-11-28    Replace em dash in thanks copy    EPPE
*/

/* Submits contact form via AJAX, managing status feedback and preventing duplicate submissions. */
export function initContactForm(doc = typeof document !== 'undefined' ? document : undefined, fetchImpl) {
  if (!doc || !fetchImpl) {
    return;
  }

  // Retrieve form and status feedback elements.
  const form = doc.getElementById('contact-form');
  const status = doc.getElementById('form-status');
  if (!form || !status) {
    return;
  }

  const button = form.querySelector('button[type="submit"]');
  let sending = false;

  /* Shows a status message under the form and moves focus to it. */
  function show(message) {
    status.textContent = message;
    status.hidden = false;
    /* role="status" announces it; moving focus makes it findable by keyboard. */
    status.setAttribute('tabindex', '-1');
    status.focus();
  }

  // Intercept submit to send form data through fetchImpl without navigating away.
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (sending) {
      return;
    }
    sending = true;
    if (button) {
      button.disabled = true;
    }

    const FormDataClass = doc.defaultView ? doc.defaultView.FormData : FormData;
    fetchImpl(form.action, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormDataClass(form),
    })
      .then((r) => r.json())
      .then((data) => {
        if (data && data.success) {
          form.reset();
          show('Thanks, your message has been sent. I reply within one working day.');
        } else {
          show('Sorry, that did not send. Please email me directly at exanesevan@gmail.com.');
        }
      })
      .catch(() => {
        show('Sorry, that did not send. Please email me directly at exanesevan@gmail.com.');
      })
      .finally(() => {
        sending = false;
        if (button) {
          button.disabled = false;
        }
      });
  });
}
