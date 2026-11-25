/*
Program name : map.js
Description  : The click-to-load map: no request until clicked.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-26

History
Date          Description                       Programmer name
2026-11-26    Initial Implementation            EPPE
*/

/* Initializes click-to-load map embeds, deferring network requests until requested. */
export function initMaps(doc = typeof document !== 'undefined' ? document : undefined) {
  if (!doc) {
    return;
  }

  // Find all map placeholder figures with load buttons.
  const loaders = doc.querySelectorAll('[data-map-load]');
  if (!loaders.length) {
    return;
  }

  /* Mounts the map iframe into its figure and shifts focus to the frame. */
  function mount(fig) {
    if (!fig || fig.querySelector('iframe')) {
      return;
    }
    const frame = doc.createElement('iframe');
    const src = fig.getAttribute('data-map-src') || '';
    const title = fig.getAttribute('data-map-title') || 'Map';
    frame.src = src;
    frame.title = title;
    frame.loading = 'lazy';
    frame.referrerPolicy = 'no-referrer-when-downgrade';
    frame.setAttribute('src', src);
    frame.setAttribute('title', title);
    frame.setAttribute('loading', 'lazy');
    frame.setAttribute('referrerpolicy', 'no-referrer-when-downgrade');
    const gate = fig.querySelector('.map-gate');
    if (gate) {
      gate.hidden = true;
    }
    fig.insertBefore(frame, fig.firstChild);
    /* Focus moves to the iframe because the clicked button disappears with the gate. */
    frame.focus();
  }

  // Unhide every load button and attach its click handler.
  for (let i = 0; i < loaders.length; i++) {
    loaders[i].hidden = false;
    loaders[i].addEventListener('click', (e) => {
      const target = e.target;
      const fig = target && target.closest ? target.closest('[data-map-src]') : null;
      if (fig) {
        mount(fig);
      }
    });
  }
}
