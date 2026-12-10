/*
Program name : ProjectCard.test.jsx
Description  : Verify card content and slotted actions.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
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
