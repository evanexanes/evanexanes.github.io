/*
Program name : Hero.test.jsx
Description  : Check the hero video controls and the reduced motion rule.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-11

History
Date          Description                       Programmer name
2026-12-11    Initial Implementation            EPPE
*/

import { it, expect, vi, afterEach } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import Hero from './Hero'

afterEach(() => vi.unstubAllGlobals())

// Answer every media query from a list of the ones that are true.
const media = (...on) => vi.stubGlobal('matchMedia', query => ({ matches: on.some(part => query.includes(part)) }))
const show = () => {
  const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue()
  play.mockClear()
  render(<MemoryRouter><Hero /></MemoryRouter>)
  return { play, video: document.querySelector('video') }
}

it('names the owner and plays the wide cut', () => {
  media()
  const { play, video } = show()
  screen.getByText('Evan Exanes, web developer and SEO specialist')
  expect(video.getAttribute('src')).toMatch(/hero\/before-after\.mp4$/)
  expect(play).toHaveBeenCalledOnce()
})

it('uses the tall cut on a phone', () => {
  media('max-width')
  expect(show().video.getAttribute('src')).toMatch(/before-after-tall\.mp4$/)
})

it('waits for the visitor when less motion is asked for', async () => {
  media('reduced-motion')
  const { play, video } = show()
  expect(play).not.toHaveBeenCalled()
  await userEvent.click(screen.getByRole('button', { name: 'Play video' }))
  expect(play).toHaveBeenCalledOnce()
  fireEvent.play(video)
  screen.getByRole('button', { name: 'Pause video' })
})
