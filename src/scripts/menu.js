/*
Program name : menu.js
Description  : The phone menu drawer: open, close, focus trap.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-26

History
Date          Description                       Programmer name
2026-11-26    Initial Implementation            EPPE
*/

/* Initializes the mobile navigation drawer, backdrop shade, and focus trap. */
export function initMenu(doc = typeof document !== 'undefined' ? document : undefined, win = typeof window !== 'undefined' ? window : undefined) {
  if (!doc || !win) {
    return;
  }

  // Retrieve navigation toggle, drawer container, and backdrop elements.
  const toggle = doc.getElementById('nav-toggle');
  const drawer = doc.getElementById('site-drawer');
  const shade = doc.getElementById('drawer-shade');
  if (!toggle || !drawer || !shade) {
    return;
  }

  const root = doc.documentElement;
  const reduce = win.matchMedia('(prefers-reduced-motion: reduce)');
  let hideTimer = null;

  /* Checks whether the drawer is currently open based on aria-expanded. */
  function isOpen() {
    return toggle.getAttribute('aria-expanded') === 'true';
  }

  /* Collects all focusable interactive elements within the drawer. */
  function focusables() {
    const all = drawer.querySelectorAll('a[href], button:not([disabled])');
    const out = [];
    for (let i = 0; i < all.length; i++) {
      if (!all[i].getClientRects || all[i].getClientRects().length) {
        out.push(all[i]);
      }
    }
    return out;
  }

  /* Opens the drawer, updates accessibility state, and moves focus to the first link. */
  function open() {
    win.clearTimeout(hideTimer);
    drawer.hidden = false;
    shade.hidden = false;
    root.classList.add('drawer-open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Close menu');
    void drawer.offsetWidth;
    drawer.classList.add('is-open');
    shade.classList.add('is-open');
    const start = drawer.querySelector('.drawer-nav a');
    const f = focusables();
    if (start) {
      start.focus();
    } else if (f.length) {
      f[0].focus();
    }
  }

  /* Closes the drawer with a transition delay and optionally returns focus to the toggle button. */
  function close(returnFocus) {
    if (!isOpen()) {
      return;
    }
    drawer.classList.remove('is-open');
    shade.classList.remove('is-open');
    root.classList.remove('drawer-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
    hideTimer = win.setTimeout(() => {
      drawer.hidden = true;
      shade.hidden = true;
    }, reduce && reduce.matches ? 0 : 260);
    if (returnFocus) {
      toggle.focus();
    }
  }

  // Toggle drawer open or closed when the toggle button is clicked.
  toggle.addEventListener('click', () => {
    if (isOpen()) {
      close(true);
    } else {
      open();
    }
  });

  // Close drawer and return focus when clicking the dimmed backdrop.
  shade.addEventListener('click', () => {
    close(true);
  });

  // Handle clicks on close buttons and navigation links inside the drawer.
  drawer.addEventListener('click', (e) => {
    if (e.target.closest('[data-drawer-close]')) {
      close(true);
      return;
    }
    const link = e.target.closest('a[href]');
    if (link) {
      close((link.getAttribute('href') || '').indexOf('#') < 0);
    }
  });

  // Trap keyboard focus inside the drawer and close on Escape key.
  doc.addEventListener('keydown', (e) => {
    if (!isOpen()) {
      return;
    }
    if (e.key === 'Escape') {
      e.preventDefault();
      close(true);
      return;
    }
    if (e.key !== 'Tab') {
      return;
    }
    const f = focusables();
    if (!f.length) {
      return;
    }
    const first = f[0];
    const last = f[f.length - 1];
    if (!drawer.contains(doc.activeElement)) {
      e.preventDefault();
      (e.shiftKey ? last : first).focus();
      return;
    }
    if (e.shiftKey && doc.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && doc.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  // Close the drawer without moving focus when the viewport expands to desktop width.
  const wide = win.matchMedia('(min-width: 1025px)');
  /* Closes the drawer when desktop media query matches. */
  const onWideChange = (e) => {
    if (e.matches) {
      close(false);
    }
  };
  if (wide.addEventListener) {
    wide.addEventListener('change', onWideChange);
  } else if (wide.addListener) {
    wide.addListener(onWideChange);
  }
}
