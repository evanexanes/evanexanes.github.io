/*
Program name : ServicesPage.test.jsx
Description  : Check covers, steps and the search line.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-13

History
Date          Description                       Programmer name
2026-12-13    Initial Implementation            EPPE
2026-12-13    Cover the fuller, visual page     EPPE
2026-12-13    Test Services as one document  EPPE
*/

import { existsSync } from 'node:fs'
import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, test } from 'vitest'
import ServicesPage from './ServicesPage'
import { ladder, fit, scope, schedule } from '../data/site'

const show = () => render(<MemoryRouter><ServicesPage /></MemoryRouter>)
const part = name => within(screen.getByRole('region', { name }))

describe('Services', () => {
  test('states the three prices beside the title', () => {
    show()
    const rows = [...document.querySelectorAll('.cover .report__facts > div')]
    expect(rows).toHaveLength(ladder.length)
    rows.forEach((row, index) => {
      expect(row.textContent).toContain(ladder[index].title)
      expect(row.textContent).toContain(ladder[index].price)
    })
  })

  test('reads as one document with its sections listed', () => {
    show()
    const headings = [...document.querySelectorAll('.paper h2')].map(heading => heading.textContent)
    expect(headings).toEqual([...ladder.map(step => step.title), 'The 14 days of a Fix', 'Search basics and AI answers', 'Who this is for', 'Questions about price and timing'])
    const contents = screen.getByRole('navigation', { name: 'On this page' })
    expect(within(contents).getAllByRole('link')).toHaveLength(headings.length)
  })

  test('states price, time, who and your part for every step', () => {
    show()
    ladder.forEach(step => {
      const region = screen.getByRole('region', { name: step.title })
      expect([...region.querySelectorAll('.step__facts dt')].map(term => term.textContent)).toEqual(['Price', 'Time', 'Done by', 'Your part'])
      expect(region.querySelector('.step__facts').textContent).toContain(step.price)
      expect(region.querySelector('.part__question')).not.toBeNull()
      expect(region.querySelectorAll(':scope > p').length, step.title).toBeGreaterThanOrEqual(3)
    })
  })

  test('lists what the Fix repairs and what you keep', () => {
    show()
    const region = screen.getByRole('region', { name: 'Website Fix' })
    for (const item of scope.flatMap(group => group.items)) expect(region.textContent).toContain(item.title)
  })

  test('sets the 14 days out as a table', () => {
    show()
    const table = part('The 14 days of a Fix').getByRole('table')
    expect(table.querySelectorAll('tbody tr')).toHaveLength(schedule.length)
  })

  test('shows screenshots that open full size, and no drawn widgets', () => {
    show()
    const images = [...document.querySelectorAll('.paper img')]
    expect(images.length).toBeGreaterThanOrEqual(6)
    for (const image of images) {
      expect(existsSync('public' + new URL(image.src).pathname), image.src).toBe(true)
      expect(image.closest('button'), image.src).not.toBeNull()
    }
    expect(document.querySelectorAll('.paper .icon, .covers, .timeline, .fit, .figure-strip, .icon-list')).toHaveLength(0)
  })

  test('offers the search line without a number', () => {
    show()
    const region = screen.getByRole('region', { name: 'Search basics and AI answers' })
    expect(region.textContent).toContain('Quoted in writing')
    expect(region.textContent).not.toMatch(/USD/)
    expect(within(region).getByRole('link', { name: 'What the search work covers' })).toHaveAttribute('href', '/services/search-and-ai-answers')
  })

  test('says who it is for and what it leaves out', () => {
    show()
    const region = screen.getByRole('region', { name: 'Who this is for' })
    for (const item of fit) expect(region.textContent).toContain(item.text)
    expect(region.textContent).toContain('Not covered')
  })
})
