/*
Program name : App.test.jsx
Description  : Check routing, navigation and document metadata.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Cover real route navigation       EPPE
2026-12-10    Exercise project filters          EPPE
2026-12-10    Cover the details modal           EPPE
2026-12-10    Match the new Home headline       EPPE
2026-12-10    Choose Dark from the menu         EPPE
2026-12-10    Toggle from the header icon       EPPE
2026-12-10    Allow both header icon copies     EPPE
2026-12-11    Remove gallery and guestbook      EPPE
2026-12-12    Open a non-case-study project     EPPE
*/

import { it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { PortfolioContent } from './App'
import { ThemeProvider } from './context/ThemeContext'
import { projects } from './data/projects'
import { hasCaseStudy } from './data/caseStudies'
import { navLinks, titleForPath } from './data/navLinks'

// Render the real portfolio starting at a selected route.
function renderAt(path) {
  return render(<ThemeProvider><MemoryRouter initialEntries={[path]}><PortfolioContent /></MemoryRouter></ThemeProvider>)
}
it('renders Home at /', () => {
  renderAt('/')
  const headings = screen.getAllByRole('heading', { level: 1 })
  expect(headings).toHaveLength(1)
  expect(headings[0]).toHaveTextContent(/Your website fixed/)
})
it('shows one nav link per inNav entry', () => {
  renderAt('/')
  const nav = within(screen.getByRole('navigation', { name: 'Main' }))
  expect(nav.getAllByRole('link')).toHaveLength(navLinks.filter(link => link.inNav).length)
  expect(nav.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page')
})
it('lazy-loads Credits with a status fallback', async () => {
  renderAt('/credits')
  expect(screen.getByText('Loading page')).toHaveAttribute('role', 'status')
  expect(await screen.findByRole('heading', { level: 1, name: /credits/i })).toBeVisible()
})
it('shows Not Found for an unknown path', () => {
  renderAt('/nope')
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Page not found/)
  expect(within(screen.getByRole('main')).getByRole('link', { name: /home/i })).toHaveAttribute('href', '/')
})
it('sets the document title per route', () => {
  renderAt('/work')
  expect(document.title).toBe(titleForPath('/work'))
  expect(window.scrollTo).toHaveBeenCalledWith(0, 0)
})
it('opens and closes the menu', async () => {
  renderAt('/')
  const menu = screen.getByRole('button', { name: 'Menu' })
  expect(menu).toHaveAttribute('aria-expanded', 'false')
  await userEvent.click(menu)
  expect(menu).toHaveAttribute('aria-expanded', 'true')
  await userEvent.keyboard('{Escape}')
  expect(menu).toHaveAttribute('aria-expanded', 'false')
  expect(menu).toHaveFocus()
})
it('updates the theme-color metadata when theme toggles', async () => {
  renderAt('/')
  const meta = document.querySelector('meta[name="theme-color"]')
  const light = meta.content
  // Phone and wide copies exist; CSS shows one at a time.
  await userEvent.click(screen.getAllByRole('button', { name: 'Dark theme' })[0])
  expect(meta.content).not.toBe(light)
})

// Filtering changes both the visible cards and the announced count.
it('Work filter shows only school projects', async () => {
  renderAt('/work')
  await userEvent.click(screen.getByRole('button', { name: 'School projects' }))
  const count = projects.filter(p => p.kind === 'school').length
  expect(screen.getAllByRole('article')).toHaveLength(count)
  expect(screen.getByText('Showing ' + count + ' of ' + projects.length + ' projects')).toHaveAttribute('role', 'status')
})

it('opens project details in the portal modal and closes it', async () => {
  renderAt('/work')
  // The three featured projects have case study pages; the rest open this dialog.
  const project = projects.find(item => !hasCaseStudy(item.slug))
  const first = screen.getAllByRole('button', { name: 'Details' })[0]
  await userEvent.click(first)
  const dialog = within(document.getElementById('modal-root')).getByRole('dialog', { name: project.title })
  expect(dialog).toHaveTextContent(project.summary)
  await userEvent.click(within(dialog).getByRole('button', { name: 'Close' }))
  expect(document.getElementById('modal-root')).toBeEmptyDOMElement()
})
