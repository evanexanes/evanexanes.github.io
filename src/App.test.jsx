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
2026-12-12    Open the Sample Fix dialog        EPPE
2026-12-13    Filter by type of work            EPPE
2026-12-13    Cover the phone menu sheet        EPPE
2026-12-13    Keep pages inside the menu        EPPE
2026-12-13    Open services with the arrow      EPPE
2026-12-13    Expect the new Home headline      EPPE
*/

import { it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { PortfolioContent } from './App'
import { ThemeProvider } from './context/ThemeContext'
import { filterProjects } from './utils/filterProjects'
import { projects } from './data/projects'
import { sampleFix } from './data/offer'
import { navLinks, titleForPath } from './data/navLinks'

// Render the real portfolio starting at a selected route.
function renderAt(path) {
  return render(<ThemeProvider><MemoryRouter initialEntries={[path]}><PortfolioContent /></MemoryRouter></ThemeProvider>)
}
it('renders Home at /', () => {
  renderAt('/')
  const headings = screen.getAllByRole('heading', { level: 1 })
  expect(headings).toHaveLength(1)
  expect(headings[0]).toHaveTextContent(/Visitors find your website/)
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
it('Work filter shows only one type of work', async () => {
  renderAt('/work')
  await userEvent.click(screen.getByRole('button', { name: 'Apps and programs' }))
  const count = filterProjects(projects, 'apps').length
  expect(screen.getAllByRole('article')).toHaveLength(count)
  expect(screen.getByText('Showing ' + count + ' of ' + projects.length + ' projects')).toHaveAttribute('role', 'status')
})

it('opens the Sample Fix dialog in the portal modal and closes it', async () => {
  renderAt('/work')
  // Every project now has a case study page, so the Work page opens its dialog from the Sample Fix card.
  await userEvent.click(screen.getByRole('button', { name: 'Read the Sample Fix' }))
  const dialog = within(document.getElementById('modal-root')).getByRole('dialog', { name: sampleFix.title })
  expect(dialog).toHaveTextContent('made-up business')
  await userEvent.click(within(dialog).getByRole('button', { name: 'Close' }))
  expect(document.getElementById('modal-root')).toBeEmptyDOMElement()
})
it('opens a sheet with the service pages and locks the page behind it', async () => {
  renderAt('/')
  const nav = () => within(screen.getByRole('navigation', { name: 'Main' }))
  expect(nav().queryByRole('link', { name: 'Website Fix' })).not.toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: 'Menu' }))
  expect(nav().queryByRole('link', { name: 'Website Fix' })).not.toBeInTheDocument()
  await userEvent.click(nav().getByRole('button', { name: 'Service pages' }))
  expect(nav().getByRole('link', { name: 'Website Fix' })).toHaveAttribute('href', '/services/website-fix')
  expect(nav().getByRole('link', { name: 'Free site check' })).toHaveAttribute('href', '/services/free-site-check')
  expect(screen.getByRole('main')).toHaveAttribute('inert')
  expect(document.body.style.overflow).toBe('hidden')
  await userEvent.click(screen.getByTestId('menu-scrim'))
  expect(screen.getByRole('button', { name: 'Menu' })).toHaveAttribute('aria-expanded', 'false')
  expect(screen.getByRole('main')).not.toHaveAttribute('inert')
  expect(document.body.style.overflow).toBe('')
})
it('keeps every page inside the menu, with no second check button in the header', () => {
  renderAt('/')
  const header = within(screen.getByRole('banner'))
  expect(header.getAllByRole('link', { name: 'Request a free site check' })).toHaveLength(1)
})
