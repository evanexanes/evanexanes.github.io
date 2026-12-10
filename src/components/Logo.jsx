/*
Program name : Logo.jsx
Description  : Draw my mark beside my name, following the theme.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

// The same strokes as the favicon, coloured by the text around it.
export default function Logo({ size = 28 }) {
  return <svg className="logo-mark" viewBox="0 0 40 40" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d="M13 8 L5 20 L13 32" />
    <path d="M19 9h14M19 20h10M19 31h14M19 9v22" />
  </svg>
}
