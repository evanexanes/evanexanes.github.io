/*
Program name : FigureStrip.test.jsx
Description  : Check the Home figures are one line each and still link.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-11

History
Date          Description                       Programmer name
2026-12-11    Initial Implementation            EPPE
2026-12-12    Test the See it target width      EPPE
2026-12-12    Check the service pages band      EPPE
*/

import fs from 'node:fs'
import { it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import FigureStrip from './FigureStrip'
import ServicePage from '../pages/ServicePage'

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

// A short label such as "See it" must still be a full 44 px wide target on a phone, not only 44 px tall.
it('gives the See it link a target at least 44 px wide and tall', () => {
  const css = fs.readFileSync('src/styles/global.css', 'utf8')
  const rule = css.match(/\.figures__meaning a\s*\{([^}]*)\}/)[1]
  expect(rule).toMatch(/min-height:\s*44px/)
  expect(rule).toMatch(/min-width:\s*44px/)
})

// Both service pages carry the band under their top section, as the services hub does.
it.each(['free-site-check', 'website-fix'])('shows the figures on the %s page', slug => {
  render(<MemoryRouter initialEntries={['/services/' + slug]}><Routes><Route path="/services/:slug" element={<ServicePage />} /></Routes></MemoryRouter>)
  expect(screen.getByRole('group', { name: 'Figures' })).toBeInTheDocument()
})
