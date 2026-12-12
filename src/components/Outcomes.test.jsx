/*
Program name : Outcomes.test.jsx
Description  : Check the scope sheet's two parts, items and limits.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-11

History
Date          Description                       Programmer name
2026-12-11    Initial Implementation            EPPE
*/

import { it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Outcomes from './Outcomes'

// The section links to the Sample Fix, so it renders inside a router.
const show = () => render(<MemoryRouter><Outcomes /></MemoryRouter>)

// The sheet separates what changes on the site from what the owner keeps.
it('groups the scope into site repairs and things to keep', () => {
  show()
  expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('What the Website Fix gets you')
  const parts = screen.getAllByRole('heading', { level: 3 }).map(node => node.textContent)
  expect(parts).toEqual(['Fixed on your site', 'Yours to keep'])
  for (const name of parts) {
    expect(within(screen.getByRole('region', { name })).getAllByRole('listitem')).toHaveLength(3)
  }
})

// The limit stays on the sheet.
it('states what is not promised', () => {
  show()
  expect(screen.getByText(/rankings or a set number of leads/)).toBeVisible()
})

// One real report picture, honest about misses, with a way to read it all.
it('shows the practice report and links to it', () => {
  show()
  expect(screen.getByRole('img').getAttribute('alt')).toMatch(/Sample Fix/)
  expect(screen.getByText(/Two readings did not improve/)).toBeVisible()
  expect(screen.getByRole('link', { name: 'Read the Sample Fix' })).toHaveAttribute('href', '/sample-fix')
})
