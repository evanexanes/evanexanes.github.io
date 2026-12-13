/*
Program name : BackToTop.test.jsx
Description  : Verify the back to top button.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-13

History
Date          Description                       Programmer name
2026-12-13    Initial Implementation            EPPE
*/

import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, test, vi } from 'vitest'
import BackToTop from './BackToTop'

// Move the page and tell the button about it.
const scrollTo = y => act(() => { window.scrollY = y; window.dispatchEvent(new Event('scroll')) })
const button = () => screen.queryByRole('button', { name: 'Back to top' })

afterEach(() => { window.scrollY = 0; vi.restoreAllMocks() })

test('appears only once the reader has scrolled down', () => {
  render(<BackToTop />)
  expect(button()).not.toBeInTheDocument()
  scrollTo(900)
  expect(button()).toBeInTheDocument()
  scrollTo(0)
  expect(button()).not.toBeInTheDocument()
})

test('returns to the top and moves focus to the content', async () => {
  const scroll = vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
  render(<><main id="main" tabIndex={-1}>Content</main><BackToTop /></>)
  scrollTo(900)
  await userEvent.click(button())
  expect(scroll).toHaveBeenCalledWith(expect.objectContaining({ top: 0 }))
  expect(document.getElementById('main')).toHaveFocus()
})
