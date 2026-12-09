/*
Program name : ThemeToggle.jsx
Description  : Light and dark theme toggle button used inside the site navbar.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-05

History
Date          Description                       Programmer name
2026-12-05    Initial Implementation            EPPE
2026-12-10    Redesign 2: one token block       EPPE
2026-12-10    Read labels from siteCopy         EPPE
*/

import { useEffect, useState } from 'react';
import { siteCopy } from '../data/siteCopy.js';
import { safeStorage } from '../scripts/theme.js';

/* Toggles the document theme attribute and persists the choice on click. */
export default function ThemeToggle({ copy = siteCopy.theme }) {
  const [theme, setTheme] = useState('light');

  /* Syncs button state with the theme already applied before hydration. */
  useEffect(() => {
    const current =
      document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
    setTheme(current);
  }, []);

  /* Flips the active theme, updates the DOM attribute and saves to storage. */
  function handleClick() {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    safeStorage(window).set('theme', next);
    setTheme(next);
  }

  const isDark = theme === 'dark';
  const label = isDark ? copy.light : copy.dark;

  return (
    /* Theme toggle button showing moon in light mode and sun in dark mode. */
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={isDark}
      className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] px-[11px] py-[9px] max-[420px]:px-[10px] max-[420px]:py-2 gap-[6px] rounded-control bg-transparent hover:bg-surface text-ink border border-field-border hover:border-ink font-sans text-[15px] max-[420px]:text-[14px] font-medium leading-[1.2] cursor-pointer whitespace-nowrap shrink-0 transition-[background-color,border-color] duration-[130ms] hover:duration-200 focus-visible:outline-[3px] focus-visible:outline-denim focus-visible:outline-offset-2"
    >
      {isDark ? (
        <svg
          width={18}
          height={18}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="shrink-0"
        >
          <circle cx={12} cy={12} r={5} />
          <line x1={12} y1={1} x2={12} y2={3} />
          <line x1={12} y1={21} x2={12} y2={23} />
          <line x1={4.22} y1={4.22} x2={5.64} y2={5.64} />
          <line x1={18.36} y1={18.36} x2={19.78} y2={19.78} />
          <line x1={1} y1={12} x2={3} y2={12} />
          <line x1={21} y1={12} x2={23} y2={12} />
          <line x1={4.22} y1={19.78} x2={5.64} y2={18.36} />
          <line x1={18.36} y1={5.64} x2={19.78} y2={4.22} />
        </svg>
      ) : (
        <svg
          width={18}
          height={18}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="shrink-0"
        >
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      )}
      <span className="sr-only">{label}</span>
    </button>
  );
}
