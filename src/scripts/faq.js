/*
Program name : faq.js
Description  : Opening one FAQ answer closes the others.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-26

History
Date          Description                       Programmer name
2026-11-26    Initial Implementation            EPPE
*/

/* Ensures only one FAQ item remains open at any time across the page. */
export function initFaq(doc = typeof document !== 'undefined' ? document : undefined) {
  if (!doc) {
    return;
  }

  // Find all accordion details elements grouped under the faq name.
  const items = doc.querySelectorAll('details[name="faq"]');
  if (!items.length) {
    return;
  }

  /* When one FAQ answer opens, closes the others so only one is open at a time. */
  function closeOthers(e) {
    const current = (e && e.currentTarget) || this;
    if (!current.open) {
      return;
    }
    for (let j = 0; j < items.length; j++) {
      if (items[j] !== current && items[j].open) {
        items[j].open = false;
      }
    }
  }

  // Listen for the toggle event on each FAQ details item.
  for (let i = 0; i < items.length; i++) {
    items[i].addEventListener('toggle', closeOthers);
  }
}
