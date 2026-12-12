/*
Program name : Faults.test.jsx
Description  : Verify the four faults on Home and their results.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-11

History
Date          Description                       Programmer name
2026-12-11    Initial Implementation            EPPE
*/

import { it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Faults from './Faults'

// The section links to the Sample Fix, so it renders inside a router.
const show = () => render(<MemoryRouter><Faults /></MemoryRouter>)

// The cards follow the visitor: find, wait, move around, enquire.
it('shows four faults in the order a visitor meets them', () => {
  show()
  expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Four faults that can cost you enquiries')
  const titles = screen.getAllByRole('heading', { level: 3 }).map(node => node.textContent)
  expect(titles).toEqual(['Search had little to show', 'Slow on a phone', 'A menu button too small to tap', 'No clear way to get in touch'])
  expect(screen.getByRole('link', { name: 'See how each one was measured' })).toHaveAttribute('href', '/sample-fix')
})

// Each card carries a described picture and the reading after the fix.
it('gives every fault a picture and its result', () => {
  show()
  const cards = screen.getAllByRole('listitem')
  expect(cards).toHaveLength(4)
  for (const card of cards) {
    expect(within(card).getByRole('img').getAttribute('alt')).toBeTruthy()
    expect(within(card).getByText(/^After the fix:/)).toBeVisible()
  }
})
