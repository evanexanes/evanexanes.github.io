/*
Program name : ProjectCard.test.jsx
Description  : Verify card content and slotted actions.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-11    Cover the story layout            EPPE
*/

import { it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import ProjectCard from './ProjectCard'

// Check the project content that visitors use to decide which link to open.
it('shows title, tags, links, status and children', () => {
  render(<ProjectCard title="Course portfolio" course="WEBPROG" year={2026} status="in-progress" summary="A portfolio." tech={['React', 'CSS']} links={{ live: '/live', code: '/code' }} image={null}><button type="button">Details</button></ProjectCard>)
  expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('Course portfolio')
  expect(screen.getAllByRole('listitem')).toHaveLength(2)
  expect(screen.getByRole('link', { name: 'Live' })).toHaveAttribute('href', '/live')
  expect(screen.getByRole('link', { name: 'Code' })).toHaveAttribute('href', '/code')
  expect(screen.getByText('In progress')).toBeVisible()
  expect(screen.getByRole('button', { name: 'Details' })).toBeVisible()
})

// The Home card tells the story and leaves the links to the details dialog.
it('shows the story layout with one action', () => {
  const card = { topic: 'Python', headline: 'Which job comes first', text: 'A short story.', tags: ['Terminal app', 'Priority queue'] }
  render(<ProjectCard slug="moto" story={card} title="MotoPulse" course="School project" label="School project" year={2026} status="completed" summary="Unused here." tech={['Python']} links={{ live: null, code: '/code' }} image={null}><button type="button">See what I built</button></ProjectCard>)
  expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('Which job comes first')
  expect(screen.getAllByRole('listitem')).toHaveLength(2)
  expect(screen.getByText('Built in 2026')).toBeVisible()
  expect(screen.queryByRole('link', { name: 'Code' })).toBeNull()
  expect(screen.queryByText('Completed')).toBeNull()
  expect(screen.getByRole('button', { name: 'See what I built' })).toBeVisible()
})

// The Work page spreads whole project records, so story data alone changes nothing.
it('keeps the standard layout when only the story data is spread', () => {
  const project = { slug: 'moto', card: { topic: 'Python', headline: 'Unused', text: 'Unused.', tags: [] }, title: 'MotoPulse', year: 2026, status: 'completed', summary: 'A summary.', tech: ['Python'], links: { live: null, code: '/code' }, image: null }
  render(<ProjectCard {...project} />)
  expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('MotoPulse')
  expect(screen.getByRole('link', { name: 'Code' })).toBeVisible()
})
