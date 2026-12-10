/*
Program name : ThemeToggle.jsx
Description  : Switch the colour theme and announce the new choice.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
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
      <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
    </button>
    <span className="sr-only" role="status">{status}</span>
  </>
}
