/*
Program name : ThemeContext.jsx
Description  : Apply colour preferences and share theme controls.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Save only a real theme choice     EPPE
*/

import { createContext, useEffect, useReducer } from 'react'

export const ThemeContext = createContext(null)
const storageKey = 'portfolio-spa:theme'

// Resolve a toggle, an explicit choice or a request to forget the choice.
export function themeReducer(state, action) {
  if (action.type === 'toggle') return { theme: state.theme === 'dark' ? 'light' : 'dark' }
  if (action.type === 'set' && ['light', 'dark'].includes(action.theme)) return { theme: action.theme }
  if (action.type === 'clear') return { theme: deviceTheme(), forgotten: true }
  return state
}

// Read the browser's own colour preference.
function deviceTheme() {
  return typeof window.matchMedia === 'function' && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

// Read a saved choice, if storage allows it.
function savedTheme() {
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
  const saved = !forgotten
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      if (saved) localStorage.setItem(storageKey, theme)
      else localStorage.removeItem(storageKey)
    } catch {
      // Document state still reflects the choice for this visit.
    }
  }, [theme, saved])
  const toggleTheme = () => dispatch({ type: 'toggle' })
  const setTheme = choice => dispatch({ type: 'set', theme: choice })
  const clearTheme = () => dispatch({ type: 'clear' })
  return <ThemeContext.Provider value={{ theme, saved, toggleTheme, setTheme, clearTheme }}>{children}</ThemeContext.Provider>
}
