/*
Program name : Steps.test.jsx
Description  : Test the Home steps, their terms and their pictures.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-11

History
Date          Description                       Programmer name
2026-12-11    Initial Implementation            EPPE
2026-12-11    Expect three picture visuals      EPPE
*/

import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import Steps from './Steps'

// The section holds links, so it renders inside a router.
const show = () => render(<MemoryRouter><Steps /></MemoryRouter>)

describe('Steps', () => {
  it('shows the rebuild as the alternative, not a third purchase', () => {
    const { container } = show()
    const items = container.querySelectorAll('.timeline > li')
    expect(items).toHaveLength(3)
    expect(items[2].className).toContain('timeline__else')
    expect(items[2].textContent).toContain('Only if a Fix will not do')
  })

  it('states terms that match the offer', () => {
    show()
    expect(screen.queryByText(/Each step priced/)).toBeNull()
    expect(screen.getByText(/14 days from the day I get access/)).toBeTruthy()
    expect(screen.getByText('USD 600')).toBeTruthy()
  })

  it('shows one picture per step, with no text boxes', () => {
    const { container } = show()
    expect(container.querySelectorAll('.timeline > li .rung-shot')).toHaveLength(3)
    expect(screen.getByRole('img', { name: /Example of the email/ })).toBeTruthy()
    expect(screen.getByAltText(/laptop on a desk showing the practice site/)).toBeTruthy()
    expect(screen.getByAltText(/page layout sketches/)).toBeTruthy()
    expect(container.querySelector('figcaption')).toBeNull()
  })
})
