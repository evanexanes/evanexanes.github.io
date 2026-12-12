/*
Program name : Audience.test.jsx
Description  : Verify who the Fix is for and what it leaves out.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-11

History
Date          Description                       Programmer name
2026-12-11    Initial Implementation            EPPE
2026-12-11    Cover the card pictures           EPPE
*/

import { it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Audience from './Audience'

// A reader should see the four fit points and the exclusions together.
it('shows the heading, four fit points and what is not covered', () => {
  render(<Audience />)
  expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('You run the business and the website too')
  expect(screen.getAllByRole('listitem')).toHaveLength(4)
  expect(screen.getByText('Not covered:').parentElement).toHaveTextContent('full redesigns and monthly upkeep')
})

// Every card carries a described picture with its size reserved.
it('shows a described picture on each card', () => {
  render(<Audience />)
  const pictures = screen.getAllByRole('img')
  expect(pictures).toHaveLength(4)
  pictures.forEach(picture => {
    expect(picture.getAttribute('alt')).not.toBe('')
    expect(picture).toHaveAttribute('width', '800')
    expect(picture).toHaveAttribute('height', '600')
  })
})
