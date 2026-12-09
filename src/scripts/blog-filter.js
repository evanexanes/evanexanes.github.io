/*
Program name : blog-filter.js
Description  : Progressive client-side topic filter for the Blog index page.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

/* Wires topic chip clicks to show matching article cards while keeping All visible without script. */
export function initBlogFilter(doc = typeof document !== 'undefined' ? document : undefined) {
  if (!doc) return;

  const buttons = [...doc.querySelectorAll('[data-blog-filter]')];
  const cards = [...doc.querySelectorAll('[data-blog-topic]')];
  if (buttons.length === 0 || cards.length === 0) return;

  /* Updates button pressed state and hides non-matching cards cleanly. */
  function applyTopic(selected) {
    for (const btn of buttons) {
      const active = btn.getAttribute('data-blog-filter') === selected;
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    }
    for (const card of cards) {
      const match = selected === 'All' || card.getAttribute('data-blog-topic') === selected;
      card.hidden = !match;
    }
  }

  for (const btn of buttons) {
    btn.addEventListener('click', () => {
      applyTopic(btn.getAttribute('data-blog-filter') || 'All');
    });
  }
}
