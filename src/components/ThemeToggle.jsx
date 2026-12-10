/*
Program name : ThemeToggle.jsx
Description  : Switch the colour theme and announce the new choice.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Show the theme as a switch        EPPE
2026-12-10    Use an icon with a text label     EPPE
*/

import { useContext, useState } from 'react'
import { ThemeContext } from '../context/ThemeContext'

// Expose the dark theme as an accessible pressed state.
export default function ThemeToggle() {
  const { theme, toggleTheme } = useContext(ThemeContext)
  const [status, setStatus] = useState('')
  function changeTheme() {
    toggleTheme()
    setStatus(theme === 'dark' ? 'Light theme on' : 'Dark theme on')
  }
  return <>
    <button className="theme-toggle" type="button" aria-label="Dark theme" aria-pressed={theme === 'dark'} onClick={changeTheme}>
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" />
      </svg>
      <span>Dark<span className="theme-toggle__more"> theme</span></span>
      <span className="theme-toggle__state" aria-hidden="true">{theme === 'dark' ? 'On' : 'Off'}</span>
    </button>
    <span className="sr-only" role="status">{status}</span>
  </>
}
