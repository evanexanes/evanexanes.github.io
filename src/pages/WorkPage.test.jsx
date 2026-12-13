/*
Program name : WorkPage.test.jsx
Description  : Check the category sections of the Work page.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-12

History
Date          Description                       Programmer name
2026-12-12    Initial Implementation            EPPE
2026-12-12    Check the heading order           EPPE
2026-12-13    Group the work by type            EPPE
2026-12-13    Cover the jump to the list        EPPE
2026-12-13    Expect the portfolio card first   EPPE
2026-12-13    Expect the Sample Fix first       EPPE
*/

import { render, screen, within, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { expect, test, vi } from 'vitest'
import WorkPage from './WorkPage'
import { projects } from '../data/projects'

// Render the page with a chosen list, as the app does after filtering.
function show(list) {
  render(<MemoryRouter><WorkPage projects={list} totalCount={projects.length} filter="all" onFilterChange={() => {}} isPending={false} listStyle={{}} onOpenProject={() => {}} /></MemoryRouter>)
}
const titles = region => within(region).getAllByRole('heading', { level: 3 }).map(heading => heading.textContent)

test('gives each type of work a section with its count, featured project first', () => {
  show(projects)
  const counts = { Websites: 7, Search: 1, 'Apps and programs': 2, 'Automation and AI': 1 }
  for (const [name, count] of Object.entries(counts)) expect(within(screen.getByRole('region', { name })).getByText('Entries: ' + count)).toBeInTheDocument()
  expect(titles(screen.getByRole('region', { name: 'Websites' }))[0]).toBe('My portfolio in React')
  expect(titles(screen.getByRole('region', { name: 'Apps and programs' }))[0]).toBe('MotoPulse')
})

test('shows every project at once, with no fold', () => {
  show(projects)
  expect(document.querySelector('details')).toBeNull()
  expect(document.querySelectorAll('.project-card')).toHaveLength(projects.length)
})

test('offers one button for all and one for each type', () => {
  show(projects)
  const group = screen.getByRole('group', { name: 'Project categories' })
  expect(within(group).getAllByRole('button').map(button => button.textContent)).toEqual(['All', 'Websites', 'Search', 'Apps and programs', 'Automation and AI'])
})

test('leaves out an empty type', () => {
  show(projects.filter(project => project.kind === 'school').slice(0, 2))
  expect(screen.queryByRole('region', { name: 'Search' })).not.toBeInTheDocument()
})

test('never skips a heading level', () => {
  show(projects)
  const levels = screen.getAllByRole('heading').map(heading => Number(heading.tagName[1]))
  levels.forEach((level, index) => expect(level - (levels[index - 1] ?? 0)).toBeLessThanOrEqual(1))
})

test('takes the reader down to the list when a type is pressed', () => {
  const scroll = vi.fn()
  Element.prototype.scrollIntoView = scroll
  show(projects)
  fireEvent.click(screen.getByRole('button', { name: 'Search' }))
  expect(scroll).toHaveBeenCalledOnce()
  delete Element.prototype.scrollIntoView
})

// The portfolio leads its own Work page and opens its case study.
test('leads the websites with this portfolio and links to its case study', () => {
  show(projects)
  const first = within(screen.getByRole('region', { name: 'Websites' })).getAllByRole('article')[0]
  expect(within(first).getAllByRole('link').map(link => link.getAttribute('href'))).toContain('/work/portfolio')
})

// The measured example sits above the first group of projects.
test('shows the Sample Fix before the project list', () => {
  show(projects)
  const card = screen.getByRole('heading', { name: 'Measured example' })
  const list = screen.getByRole('region', { name: 'Websites' })
  expect(card.compareDocumentPosition(list) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
})
