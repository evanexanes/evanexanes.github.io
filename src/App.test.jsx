/*
Program name : App.test.jsx
Description  : Check the main heading on the portfolio shell.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

import { it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from './App'

// The page identifies its author in one main heading.
it("shows Evan's name as the only h1", () => {
  render(<App />)
  const headings = screen.getAllByRole('heading', { level: 1 })
  expect(headings).toHaveLength(1)
  expect(headings[0]).toHaveTextContent(/Exanes/)
})
