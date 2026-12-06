/*
Program name : theme.js
Description  : Safe storage for the saved light or dark theme choice.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-26

History
Date          Description                       Programmer name
2026-11-26    Initial Implementation            EPPE
2026-12-06    Drop the unused initTheme         EPPE
2026-12-07    Squash for launch                 EPPE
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
