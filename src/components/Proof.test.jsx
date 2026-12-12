/*
Program name : Proof.test.jsx
Description  : Check the report teaser, its limits and the public links.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-11

History
Date          Description                       Programmer name
2026-12-11    Initial Implementation            EPPE
2026-12-11    Expect pages and two columns      EPPE
*/

import { it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Proof from './Proof'

// The section links to other pages, so it renders inside a router.
const show = () => render(<MemoryRouter><Proof /></MemoryRouter>)

// A named link's address.
const href = name => screen.getByRole('link', { name }).getAttribute('href')

// The pitch names the practice site and leads to the full report.
it('leads to the whole Sample Fix', () => {
  show()
  screen.getByRole('heading', { level: 2, name: 'See one finished Fix, including what got worse' })
  expect(screen.getByText(/made-up company/)).toBeTruthy()
  expect(href('Read the Sample Fix')).toBe('/sample-fix')
})

// The two page pictures carry readings, so their descriptions must too.
it('shows two report pages that say what they show', () => {
  show()
  const alts = screen.getAllByRole('img').map(img => img.getAttribute('alt'))
  expect(alts).toHaveLength(2)
  expect(alts.join(' ')).toContain('78 to 85')
  expect(alts.join(' ')).toContain('333 ms to 472 ms')
})

// The misses are in readable text, not only inside a picture.
it('states what did not improve', () => {
  show()
  const column = screen.getByRole('heading', { name: 'What did not improve' }).closest('li')
  for (const fact of ['333 ms to 472 ms', '94', '4.0 s']) expect(column.textContent.replace(/\u00a0/g, ' ')).toContain(fact)
})

// A reader can verify the claims without trusting this page.
it('links to the public reports, the old page and the code', () => {
  show()
  const hrefs = screen.getAllByRole('link').map(link => link.getAttribute('href'))
  expect(hrefs.filter(url => url.startsWith('https://pagespeed.web.dev/'))).toHaveLength(2)
  expect(hrefs).toContain('https://evanexanes.github.io/corporate-website/before/')
  expect(hrefs).toContain('https://github.com/evanexanes/corporate-website/commit/a5bade3')
})

// The section ends with the same request the rest of the page uses.
it('ends with the free site check', () => {
  show()
  expect(href('Request a free site check')).toBe('/contact')
})
