/*
Program name : FigureStrip.test.jsx
Description  : Check the Home figures are one line each and still link.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-11

History
Date          Description                       Programmer name
2026-12-11    Initial Implementation            EPPE
*/

import { it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import FigureStrip from './FigureStrip'

// The strip links to other pages, so it renders inside a router.
const show = props => render(<MemoryRouter><FigureStrip {...props} /></MemoryRouter>)

// On Home each number and its one line form a single link to the proof.
it('shows one linked line under each Home figure', () => {
  show({ linked: true })
  const links = screen.getAllByRole('link')
  expect(links.map(link => link.getAttribute('href'))).toEqual(['/about#certificates', '/work?category=own-site', '/work?category=school'])
  expect(links[0].textContent).toBe('33certificates, each with its PDF')
  expect(screen.queryByText('See it')).toBeNull()
})

// Services keeps the longer sentence and its separate link.
it('keeps the sentence and the link elsewhere', () => {
  show()
  expect(screen.getAllByRole('link', { name: 'See it' })).toHaveLength(3)
})
