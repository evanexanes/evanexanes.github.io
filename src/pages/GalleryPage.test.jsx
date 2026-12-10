/*
Program name : GalleryPage.test.jsx
Description  : Check the gallery filter and the preview dialog.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

import { it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import GalleryPage from './GalleryPage'
import { gallery } from '../data/gallery'

// Render the page inside a router for its call-to-action link.
function renderPage() {
  return render(<MemoryRouter><GalleryPage /></MemoryRouter>)
}

it('filters by category', async () => {
  renderPage()
  await userEvent.click(screen.getByRole('button', { name: 'School projects' }))
  const school = gallery.filter(item => item.category === 'school')
  expect(screen.getByRole('status')).toHaveTextContent('Showing ' + school.length + ' of ' + gallery.length)
  expect(screen.getAllByRole('button', { name: /^Preview:/ })).toHaveLength(school.length)
})

it('opens the preview dialog', async () => {
  renderPage()
  await userEvent.click(screen.getAllByRole('button', { name: /^Preview:/ })[0])
  const dialog = within(document.getElementById('modal-root')).getByRole('dialog')
  expect(within(dialog).getByAltText(gallery[0].alt)).toBeInTheDocument()
})
