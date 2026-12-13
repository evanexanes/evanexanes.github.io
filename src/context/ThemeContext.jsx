/*
Program name : ThemeContext.jsx
Description  : Apply colour preferences and share theme controls.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Save only a real theme choice     EPPE
2026-12-10    Allow the theme to be forgotten   EPPE
2026-12-10    Add Auto that follows the device  EPPE
2026-12-10    Drop the unused choice value      EPPE
2026-12-10    Remove the unused clear action    EPPE
2026-12-13    Run without a browser window      EPPE
*/

import { createContext, useEffect, useReducer, useState } from 'react'

export const ThemeContext = createContext(null)
const storageKey = 'portfolio-spa:theme'
const rememberKey = 'portfolio-spa:remember'

// Remembering is on unless the visitor switched it off.
function wantsMemory() {
  if (typeof window === 'undefined') return true
  try { return localStorage.getItem(rememberKey) !== 'no' } catch { return true }
}

// Resolve a toggle, an explicit choice or a device change.
export function themeReducer(state, action) {
  if (action.type === 'toggle') return { theme: state.theme === 'dark' ? 'light' : 'dark' }
  if (action.type === 'set' && ['light', 'dark'].includes(action.theme)) return { theme: action.theme }
  // A device change only counts while no choice has been made.
  if (action.type === 'device') return state.forgotten ? { theme: deviceTheme(), forgotten: true } : state
  return state
}

// Read the browser's own colour preference.
function deviceTheme() {
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

// Read a saved choice, if storage allows it.
function savedTheme() {
  if (typeof window === 'undefined') return null
  try {
    const choice = localStorage.getItem(storageKey)
    if (choice === 'light' || choice === 'dark') return choice
  } catch {
    // Private browsing can disable even storage reads.
  }
  return null
}

// Prefer a saved choice, then the browser's colour preference.
export function getInitialTheme() {
  return savedTheme() ?? deviceTheme()
}

// Keep the document theme usable even when storage is unavailable.
export function ThemeProvider({ children }) {
  const [{ theme, forgotten }, dispatch] = useReducer(themeReducer, undefined, () => ({ theme: getInitialTheme(), forgotten: savedTheme() === null }))
  // Only a real choice is kept, so a first visit follows the device.
  const [remember, setRememberState] = useState(wantsMemory)
  const saved = !forgotten && remember
  // Keep the visitor's answer about remembering the theme.
  const setRemember = value => {
    setRememberState(value)
    try {
      if (value) localStorage.removeItem(rememberKey)
      else localStorage.setItem(rememberKey, 'no')
    } catch {
      // The choice still applies to this visit.
    }
  }
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      if (saved) localStorage.setItem(storageKey, theme)
      else localStorage.removeItem(storageKey)
    } catch {
      // Document state still reflects the choice for this visit.
    }
  }, [theme, saved])
  // Follow the device until the visitor makes a choice.
  useEffect(() => {
    const query = window.matchMedia?.('(prefers-color-scheme: dark)')
    const follow = () => dispatch({ type: 'device' })
    query?.addEventListener?.('change', follow)
    return () => query?.removeEventListener?.('change', follow)
  }, [])
  const toggleTheme = () => dispatch({ type: 'toggle' })
  const setTheme = choice => dispatch({ type: 'set', theme: choice })
  return <ThemeContext.Provider value={{ theme, saved, remember, setRemember, toggleTheme, setTheme }}>{children}</ThemeContext.Provider>
}
