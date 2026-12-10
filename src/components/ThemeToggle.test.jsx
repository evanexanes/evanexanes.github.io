/*
Program name : ThemeToggle.test.jsx
Description  : Verify accessible toggling with and without storage.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Cover Light, Dark and Auto        EPPE
2026-12-10    Cover the single icon button      EPPE
*/

import { expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ThemeProvider } from '../context/ThemeContext'
import ThemeToggle from './ThemeToggle'

// Exercise the same control available in the site header.
async function toggle() {
  render(<ThemeProvider><ThemeToggle /></ThemeProvider>)
  await userEvent.click(screen.getByRole('button', { name: 'Dark theme', pressed: false }))
}
it('saves nothing until the visitor chooses', () => {
  render(<ThemeProvider><ThemeToggle /></ThemeProvider>)
  expect(localStorage.getItem('portfolio-spa:theme')).toBeNull()
})
it('saves the choice when toggled', async () => {
  await toggle()
  expect(localStorage.getItem('portfolio-spa:theme')).toBe('dark')
  expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
})
it('still toggles when storage throws', async () => {
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('blocked') })
  await toggle()
  expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
  expect(screen.getByRole('button')).toHaveAttribute('aria-pressed', 'true')
})
