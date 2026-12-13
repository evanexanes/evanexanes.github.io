/*
Program name : ThemeToggle.jsx
Description  : Switch between the light and dark theme with one icon.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Show the theme as a switch        EPPE
2026-12-10    Use an icon with a text label     EPPE
2026-12-10    Offer Light, Dark and Auto        EPPE
2026-12-10    Move one icon beside the menu     EPPE
2026-12-13    Match the pre-built icon first    EPPE
*/

import { useContext, useSyncExternalStore } from 'react'
import { ThemeContext } from '../context/ThemeContext'

// Line drawings: the moon offers the dark theme, the sun offers the light one.
const moon = <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z" />
const sun = <>
  <circle cx="12" cy="12" r="4" />
  <path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8" />
</>

// Nothing to subscribe to: the value only tells the first draw apart from the ones after it.
const never = () => () => {}

// One tap switches; until then the site follows the device.
export default function ThemeToggle() {
  const context = useContext(ThemeContext)
  // The built page shows the light icon, so the first draw over it must show the same one.
  const takingOver = useSyncExternalStore(never, () => false, () => true)
  if (!context) return null
  const { toggleTheme } = context
  const theme = takingOver ? 'light' : context.theme
  return <button type="button" className="theme-toggle" aria-label="Dark theme" aria-pressed={theme === 'dark'} onClick={toggleTheme}>
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {theme === 'dark' ? sun : moon}
    </svg>
  </button>
}
