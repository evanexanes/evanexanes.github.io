/*
Program name : Hero.test.jsx
Description  : Check the hero video controls and the reduced motion rule.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-11

History
Date          Description                       Programmer name
2026-12-11    Initial Implementation            EPPE
2026-12-12    Test the readings line            EPPE
2026-12-14    Fix video size and screen swap    EPPE
*/

import { it, expect, vi, afterEach } from 'vitest'
import { fireEvent, render, screen, act } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import Hero from './Hero'
import { sampleFix } from '../data/offer'
import { sampleReport } from '../data/sampleReport'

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

it('keeps the page-section padding off the video', () => {
  media()
  // `.block` is this site's section class, so the video must not carry it.
  expect(show().video.classList.contains('block')).toBe(false)
})

it('changes cut when the screen crosses the phone width', () => {
  let phone = false
  const listeners = new Set()
  vi.stubGlobal('matchMedia', query => ({
    matches: query.includes('max-width') && phone,
    addEventListener: (type, listener) => listeners.add(listener),
    removeEventListener: (type, listener) => listeners.delete(listener),
  }))
  const { video } = show()
  expect(video.getAttribute('src')).toMatch(/before-after\.mp4$/)
  phone = true
  act(() => listeners.forEach(listener => listener()))
  expect(video.getAttribute('src')).toMatch(/before-after-tall\.mp4$/)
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

it('shows the practice-site readings before the video, so a phone sees them on the first screen', () => {
  media()
  const { video } = show()
  const line = document.querySelector('.hero3__proof')
  expect(line).not.toBeNull()
  const { before, after, mainBefore, mainAfter } = sampleFix.pageSpeed
  for (const text of [String(before), String(after), mainBefore, mainAfter]) expect(line.textContent).toContain(text)
  expect(line.textContent).toMatch(/my own practice site, not a client/i)
  expect(line.compareDocumentPosition(video) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
})

it('comes after the free-check reassurance', () => {
  media()
  show()
  const note = screen.getByText('The check is free and you owe nothing afterwards.')
  expect(note.compareDocumentPosition(document.querySelector('.hero3__proof')) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
})

it('uses the same readings as the Sample Fix report', () => {
  const { before, after, mainBefore, mainAfter } = sampleFix.pageSpeed
  const stats = JSON.stringify(sampleReport.summary.stats)
  expect(stats).toContain(before + ' before → ' + after + ' after')
  expect(stats).toContain(mainBefore + ' to ' + mainAfter)
})
