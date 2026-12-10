/*
Program name : ThemeToggle.jsx
Description  : Choose a light, dark or device-following colour theme.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Show the theme as a switch        EPPE
2026-12-10    Use an icon with a text label     EPPE
2026-12-10    Offer Light, Dark and Auto        EPPE
*/

import { useContext, useId } from 'react'
import { ThemeContext } from '../context/ThemeContext'

const options = [['light', 'Light'], ['dark', 'Dark'], ['auto', 'Auto']]

// Radio buttons, so arrow keys work and the current choice is announced.
export default function ThemeToggle({ className = '' }) {
  const context = useContext(ThemeContext)
  const id = useId()
  if (!context) return null
  const { choice, setTheme, clearTheme } = context
  return <div role="radiogroup" aria-labelledby={id} className={('theme-picker ' + className).trim()}>
    <span id={id}>Theme</span>
    <div className="theme-picker__options">
      {options.map(([value, label]) => <label key={value}>
        <input type="radio" name={id} value={value} checked={choice === value} onChange={() => value === 'auto' ? clearTheme() : setTheme(value)} />
        <span>{label}</span>
      </label>)}
    </div>
  </div>
}
