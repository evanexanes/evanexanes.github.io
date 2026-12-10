/*
Program name : Gallery.test.jsx
Description  : Check gallery tiles, their sizes and the open callback.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

import { it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Gallery from './Gallery'
import { gallery } from '../data/gallery'

it('renders one button per item with its alt text and size', () => {
  render(<Gallery items={gallery} onOpen={() => {}} />)
  expect(screen.getAllByRole('button')).toHaveLength(gallery.length)
  for (const item of gallery) {
    const img = screen.getByAltText(item.alt)
    expect(img).toHaveAttribute('width', String(item.width))
    expect(img).toHaveAttribute('height', String(item.height))
    expect(img.closest('button')).not.toBeNull()
  }
  expect(document.querySelector('button a')).toBeNull()
})

it('calls onOpen with the id', async () => {
  const onOpen = vi.fn()
  render(<Gallery items={gallery} onOpen={onOpen} />)
  await userEvent.click(screen.getAllByRole('button')[2])
  expect(onOpen).toHaveBeenCalledWith(gallery[2].id)
})
