/*
Program name : ThemeContext.test.jsx
Description  : Verify reducer actions and restored theme preferences.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

import { expect, it } from 'vitest'
import { render } from '@testing-library/react'
import { ThemeProvider, themeReducer } from './ThemeContext'

// Exercise the reducer's supported actions and fallback.
it('toggles from light to dark', () => expect(themeReducer({ theme: 'light' }, { type: 'toggle' })).toEqual({ theme: 'dark' }))
it('sets an explicit preference', () => expect(themeReducer({ theme: 'dark' }, { type: 'set', theme: 'light' })).toEqual({ theme: 'light' }))
it('keeps state for unknown actions', () => expect(themeReducer({ theme: 'dark' }, { type: 'nope' })).toEqual({ theme: 'dark' }))
it('restores a saved dark theme', () => {
  localStorage.setItem('portfolio-spa:theme', 'dark')
  render(<ThemeProvider><span /></ThemeProvider>)
  expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
})
