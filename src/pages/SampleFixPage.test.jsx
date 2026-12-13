/*
Program name : SampleFixPage.test.jsx
Description  : Check that Sample Fix reads as one report.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-13

History
Date          Description                       Programmer name
2026-12-13    Initial Implementation            EPPE
2026-12-13    Cover the visual report           EPPE
2026-12-13    Check the plain report layout     EPPE
*/

import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, test } from 'vitest'
import fs from 'node:fs'
import SampleFixPage from './SampleFixPage'
import { sampleReport } from '../data/sampleReport'
import { ladder } from '../data/site'

const show = () => render(<MemoryRouter><SampleFixPage /></MemoryRouter>)
const paper = () => document.querySelector('.paper')

describe('Sample Fix', () => {
  test('is one report, read from the summary to one offer', () => {
    show()
    expect([...paper().querySelectorAll('h2')].map(heading => heading.textContent)).toEqual([
      'Summary', sampleReport.speed.title, sampleReport.contact.title, sampleReport.search.title, 'What I would fix next', 'One offer',
    ])
  })

  test('opens with three numbered lines, not cards', () => {
    show()
    expect(paper().querySelectorAll('.top-three > li')).toHaveLength(3)
  })

  test('numbers four findings and reads each the same way', () => {
    show()
    const findings = [...document.querySelectorAll('.finding')]
    expect(findings).toHaveLength(4)
    findings.forEach((finding, index) => {
      expect(finding.querySelector('.finding__number').textContent).toBe(String(index + 1))
      expect([...finding.querySelectorAll('dt')].map(term => term.textContent)).toEqual(['What I saw', 'Why it matters', 'What I changed', 'Result'])
    })
  })

  test('shows only evidence: six screenshots that exist, and no drawn widgets', () => {
    show()
    const pictures = [...paper().querySelectorAll('img')]
    expect(pictures).toHaveLength(6)
    for (const picture of pictures) expect(fs.existsSync('public/' + picture.getAttribute('src').replace(/^\//, ''))).toBe(true)
    expect(document.querySelectorAll('.dial, .tally, .charts, .checks, .title-cards, .report__stats, .report__changes, .costs, .faq, .status, details')).toHaveLength(0)
    expect(paper().querySelectorAll('svg').length).toBe(3)
  })

  test('marks the problems on the phone screenshot and names each mark', () => {
    show()
    const figure = document.querySelector('.annotated')
    const marks = [...figure.querySelectorAll('.annotated__mark')].map(mark => mark.textContent)
    expect(marks).toEqual(['1', '2', '3'])
    expect(figure.querySelectorAll('figcaption li')).toHaveLength(marks.length)
  })

  test('puts every reading, check and page title in a plain table', () => {
    show()
    for (const name of ['Phone readings', 'Desktop readings', 'Phone and contact checks', 'Search checks', 'Page titles, before and after']) {
      expect(screen.getByRole('table', { name })).toBeTruthy()
    }
    const titles = screen.getByRole('table', { name: 'Page titles, before and after' })
    for (const [page, before, after] of sampleReport.search.titles) {
      for (const value of [page, before, after]) expect(titles.textContent).toContain(value)
    }
  })

  test('ranks every problem in one table with its status', () => {
    show()
    const table = screen.getByRole('table', { name: 'Problems ranked, with what happened to each' })
    const rows = within(table).getAllByRole('row').slice(1)
    expect(rows).toHaveLength(sampleReport.ranked.length)
    rows.forEach((row, index) => {
      expect(within(row).getByRole('rowheader').textContent).toBe(String(index + 1))
      expect(row.textContent).toMatch(/Fixed|Partly fixed|Next/)
    })
  })

  test('ends on one offer with the price and where to read about it', () => {
    show()
    const region = screen.getByRole('region', { name: 'One offer' })
    expect(region.textContent).toContain(ladder[1].price)
    expect(within(region).getByRole('link', { name: 'What the Website Fix covers' }).getAttribute('href')).toBe('/services/website-fix')
  })
})
