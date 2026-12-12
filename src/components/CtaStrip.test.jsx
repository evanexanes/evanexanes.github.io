/*
Program name : CtaStrip.test.jsx
Description  : Check the thin request bands on Home.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-12

History
Date          Description                       Programmer name
2026-12-12    Initial Implementation            EPPE
*/

import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { expect, test } from 'vitest'
import HomePage from '../pages/HomePage'

test('puts one request band after the steps and one after the proof', () => {
  const { container } = render(<MemoryRouter><HomePage /></MemoryRouter>)
  const strips = [...container.querySelectorAll('.cta-strip')]
  expect(strips).toHaveLength(2)
  expect(strips.map(strip => strip.previousElementSibling.getAttribute('aria-labelledby'))).toEqual(['steps-title', 'proof-title'])
  for (const strip of strips) {
    expect(strip.textContent).toBe('Request a free site check')
    expect(strip.querySelector('a').getAttribute('href')).toBe('/contact')
  }
})

test('does not repeat the request inside the sections above the bands', () => {
  const { container } = render(<MemoryRouter><HomePage /></MemoryRouter>)
  for (const id of ['steps-title', 'proof-title']) {
    expect(container.querySelector('section[aria-labelledby="' + id + '"] a[href="/contact"]')).toBeNull()
  }
})
