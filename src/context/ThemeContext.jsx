/*
Program name : ThemeContext.jsx
Description  : Apply colour preferences and share theme controls.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

import { createContext, useEffect, useReducer } from 'react'

export const ThemeContext = createContext(null)
const storageKey = 'portfolio-spa:theme'

// Resolve a toggle or an explicit choice to a supported theme.
export function themeReducer(state, action) {
  if (action.type === 'toggle') return { theme: state.theme === 'dark' ? 'light' : 'dark' }
  if (action.type === 'set' && ['light', 'dark'].includes(action.theme)) return { theme: action.theme }
  return state
}

// Prefer a saved choice, then the browser's colour preference.
export function getInitialTheme() {
  try {
    const choice = localStorage.getItem(storageKey)
    if (choice === 'light' || choice === 'dark') return choice
  } catch {
    // Private browsing can disable even storage reads.
  }
  return typeof window.matchMedia === 'function' && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

// Keep the document theme usable even when storage is unavailable.
export function ThemeProvider({ children }) {
  const [{ theme }, dispatch] = useReducer(themeReducer, undefined, () => ({ theme: getInitialTheme() }))
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem(storageKey, theme)
    } catch {
      // Document state still reflects the choice for this visit.
    }
  }, [theme])
  const toggleTheme = () => dispatch({ type: 'toggle' })
  const setTheme = choice => dispatch({ type: 'set', theme: choice })
  return <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>{children}</ThemeContext.Provider>
}
