/*
Program name : theme.js
Description  : The light and dark theme switch, with safe storage.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-26

History
Date          Description                       Programmer name
2026-11-26    Initial Implementation            EPPE
*/

/* Provides a safe wrapper around localStorage that ignores errors in private browsing. */
export function safeStorage(win = typeof window !== 'undefined' ? window : undefined) {
  return {
    /* Retrieves a value from localStorage or returns null if blocked or not set. */
    get(key) {
      try {
        return win?.localStorage?.getItem(key) ?? null;
      } catch {
        return null;
      }
    },
    /* Stores a key-value pair in localStorage or silently fails if storage is blocked. */
    set(key, value) {
      try {
        win?.localStorage?.setItem(key, value);
      } catch {}
    },
  };
}

/* Initializes theme toggle buttons, updates data-theme attribute, and syncs accessibility state. */
export function initTheme(
  doc = typeof document !== 'undefined' ? document : undefined,
  storage = safeStorage(typeof window !== 'undefined' ? window : undefined)
) {
  if (!doc) {
    return;
  }

  // Find root element and all theme toggle buttons.
  const root = doc.documentElement;
  if (!root) {
    return;
  }
  const btns = doc.querySelectorAll('[data-theme-toggle]');
  if (!btns.length) {
    return;
  }

  /* Synchronizes aria-pressed on every theme toggle button with the current data-theme. */
  function sync() {
    const dark = String(root.getAttribute('data-theme') === 'dark');
    for (let i = 0; i < btns.length; i++) {
      btns[i].setAttribute('aria-pressed', dark);
    }
  }

  /* Toggles theme between light and dark, persists selection to storage, and syncs button states. */
  function flip() {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    storage.set('theme', next);
    sync();
  }

  // Attach click listener to each theme toggle button.
  for (let i = 0; i < btns.length; i++) {
    btns[i].addEventListener('click', flip);
  }

  // Synchronize button states to match initial theme.
  sync();
}
