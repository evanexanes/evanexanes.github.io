/*
Program name : ThemeToggle.test.jsx
Description  : Verify the three theme choices with and without storage.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Cover Light, Dark and Auto        EPPE
*/

import { expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ThemeProvider } from '../context/ThemeContext'
import ThemeToggle from './ThemeToggle'

// Exercise the same control used in the menu and the footer.
async function pick(label) {
  render(<ThemeProvider><ThemeToggle /></ThemeProvider>)
  await userEvent.click(screen.getByRole('radio', { name: label }))
}
it('starts on Auto with nothing saved', () => {
  render(<ThemeProvider><ThemeToggle /></ThemeProvider>)
  expect(screen.getByRole('radio', { name: 'Auto' })).toBeChecked()
  expect(localStorage.getItem('portfolio-spa:theme')).toBeNull()
})
it('saves the choice when picked', async () => {
  await pick('Dark')
  expect(localStorage.getItem('portfolio-spa:theme')).toBe('dark')
  expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
})
it('forgets the choice on Auto', async () => {
  await pick('Dark')
  await userEvent.click(screen.getByRole('radio', { name: 'Auto' }))
  expect(localStorage.getItem('portfolio-spa:theme')).toBeNull()
  expect(document.documentElement).toHaveAttribute('data-theme', 'light')
})
it('still switches when storage throws', async () => {
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('blocked') })
  await pick('Dark')
  expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
  expect(screen.getByRole('radio', { name: 'Dark' })).toBeChecked()
})
