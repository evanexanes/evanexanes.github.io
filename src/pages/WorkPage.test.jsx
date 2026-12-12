/*
Program name : WorkPage.test.jsx
Description  : Check the category sections of the Work page.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-12

History
Date          Description                       Programmer name
2026-12-12    Initial Implementation            EPPE
2026-12-12    Check the heading order           EPPE
*/

import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { expect, test } from 'vitest'
import WorkPage from './WorkPage'
import { projects } from '../data/projects'

// Render the page with a chosen list, as the app does after filtering.
function show(list) {
  render(<MemoryRouter><WorkPage projects={list} totalCount={projects.length} filter="all" onFilterChange={() => {}} isPending={false} listStyle={{}} onOpenProject={() => {}} /></MemoryRouter>)
}
const titles = region => within(region).getAllByRole('heading', { level: 3 }).map(heading => heading.textContent)

test('gives each category a section with its count, featured project first', () => {
  show(projects)
  const school = screen.getByRole('region', { name: 'School projects' })
  const own = screen.getByRole('region', { name: 'Sites of my own' })
  expect(within(school).getByText('4 projects')).toBeInTheDocument()
  expect(within(own).getByText('5 projects')).toBeInTheDocument()
  expect(titles(school)[0]).toBe('MotoPulse')
  expect(titles(own)[0]).toBe('Company site in Elementor')
})

test('folds the projects after the third into a closed "more" list', () => {
  show(projects)
  const own = screen.getByRole('region', { name: 'Sites of my own' })
  const fold = own.querySelector('details')
  expect(fold.open).toBe(false)
  expect(fold.querySelector('summary').textContent).toBe('2 more projects')
  expect(titles(fold)).toHaveLength(2)
  expect(screen.getByRole('region', { name: 'School projects' }).querySelector('summary').textContent).toBe('1 more project')
})

test('leaves out an empty category and needs no fold for a short one', () => {
  show(projects.filter(project => project.kind === 'school').slice(0, 2))
  expect(screen.queryByRole('region', { name: 'Sites of my own' })).not.toBeInTheDocument()
  expect(document.querySelector('details')).toBeNull()
})

test('never skips a heading level', () => {
  show(projects)
  const levels = screen.getAllByRole('heading').map(heading => Number(heading.tagName[1]))
  levels.forEach((level, index) => expect(level - (levels[index - 1] ?? 0)).toBeLessThanOrEqual(1))
})
