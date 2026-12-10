/*
Program name : Phase2.test.jsx
Description  : Check the Phase 2 pages, sections and metadata through the app.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Match the new pages and routes    EPPE
2026-12-10    Match the new page rules          EPPE
2026-12-10    Match the new About headings      EPPE
2026-12-10    Match the new FAQ placement       EPPE
2026-12-10    Expect questions on Sample Fix    EPPE
*/

// Open the whole app at one address and wait for its heading.
import fs from 'node:fs'
import { describe, it, expect } from 'vitest'
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, useLocation } from 'react-router-dom'
import { PortfolioContent } from './App'
import { ThemeProvider } from './context/ThemeContext'

let where
function Spy() { where = useLocation(); return null }
async function at(path) {
  const view = render(<ThemeProvider><MemoryRouter initialEntries={[path]}><PortfolioContent /><Spy /></MemoryRouter></ThemeProvider>)
  await screen.findByRole('heading', { level: 1 }, { timeout: 4000 })
  return view
}
const main = () => document.getElementById('main')
const hrefs = () => [...main().querySelectorAll('a')].map(a => a.getAttribute('href'))
const FAQ_PATHS = ['/services', '/contact', '/sample-fix']

describe('phase 2', () => {
  it('D1 figures', async () => {
    await at('/')
    for (const h of ['/about#certificates', '/work?category=own-site', '/work?category=school']) expect(hrefs()).toContain(h)
    const t = main().textContent
    expect(t).toMatch(/33\s*certificates/i)
    expect(t).toMatch(/5\s*sites of my own/i)
    expect(t).toMatch(/4\s*school projects/i)
  })
  it('D2 services and prices', async () => {
    await at('/services')
    for (const n of ['Free site check', 'Website Fix', 'Full rebuild', 'USD 600']) expect(main().textContent).toContain(n)
    expect(hrefs()).toContain('/contact')
    expect(hrefs()).toContain('/sample-fix')
  })
  it('blog filters by topic and opens a note', async () => {
    await at('/blog')
    await userEvent.click(screen.getByRole('button', { name: 'Technical SEO' }))
    expect(screen.getAllByRole('link', { name: 'Read the article' })).toHaveLength(1)
    await userEvent.click(screen.getByRole('link', { name: 'Read the article' }))
    await waitFor(() => expect(where.pathname).toBe('/blog/why-your-site-shows-no-description-in-google'))
    expect(document.querySelector('meta[name="robots"]')).toBeNull()
  })
  it('site check form refuses empty fields without sending', async () => {
    await at('/contact')
    await userEvent.click(screen.getByRole('button', { name: 'Send my request' }))
    expect(main().textContent).toContain('Please enter your website address.')
    expect(document.activeElement.getAttribute('name')).toBe('name')
  })
  it.each(['/', '/work'])('D3 sample fix on %s', async path => {
    await at(path)
    screen.getByRole('heading', { name: 'One Website Fix, measured before and after' })
    expect(main().textContent).toContain('4-page practice site, 4 Dec 2026')
    expect(main().textContent).toContain('Lighthouse 13.6.0, median of 3 runs')
    await userEvent.click(screen.getByRole('button', { name: 'Read the Sample Fix' }))
    const dialog = document.querySelector('dialog[open]')
    for (const s of ['333 ms', '472 ms', '94']) expect(dialog.textContent).toContain(s)
    const out = [...dialog.querySelectorAll('a')].map(a => a.href)
    expect([...dialog.querySelectorAll('a')].map(a => a.getAttribute('href'))).toContain('/sample-fix')
    expect(out).toContain('https://github.com/evanexanes/corporate-website/commit/a5bade3')
    const imgs = [...dialog.querySelectorAll('img')]
    expect(imgs.length).toBeGreaterThanOrEqual(2)
    for (const i of imgs) { expect(i.alt).toBeTruthy(); expect(fs.existsSync('public/' + i.getAttribute('src').replace(/^\//, ''))).toBe(true) }
  })
  it('D4 url filter', async () => {
    await at('/work?category=school')
    expect(main().textContent).toContain('MotoPulse')
    expect(main().textContent).not.toContain('Travel blog in WordPress')
    await userEvent.click(screen.getByRole('button', { name: /Sites of my own/ }))
    await waitFor(() => expect(where.search).toBe('?category=own-site'))
  })
  it('D4 unknown category shows all', async () => {
    await at('/work?category=nope')
    expect(main().textContent).toContain('MotoPulse')
    expect(main().textContent).toContain('Travel blog in WordPress')
  })
  it('D5 about', async () => {
    await at('/about')
    const table = screen.getByRole('table', { name: /At a glance/ })
    for (const r of ['Course', 'Senior high', 'Work', 'Time zone', 'Certificates']) within(table).getByRole('rowheader', { name: r })
    screen.getByRole('heading', { level: 2, name: 'What working with me looks like' })
    const pdfs = [...document.querySelectorAll('#certificates a')].map(a => a.getAttribute('href')).filter(h => h.endsWith('.pdf'))
    expect(new Set(pdfs).size).toBe(33)
    for (const h of pdfs) expect(fs.existsSync('public/' + decodeURIComponent(h).replace(/^\//, ''))).toBe(true)
  })
  it('D6 gallery', async () => {
    await at('/gallery')
    await userEvent.click(screen.getByRole('button', { name: 'Show all 37 screenshots' }))
    const srcs = () => [...main().querySelectorAll('figure img')].map(i => i.getAttribute('src').split('/').pop())
    expect(new Set(srcs()).size).toBe(37)
    for (const s of srcs()) expect(fs.existsSync('public/gallery/' + s)).toBe(true)
    for (const img of main().querySelectorAll('figure img')) {
      expect(img.alt.length).toBeGreaterThan(15)
      expect(img.closest('figure').querySelector('figcaption').textContent).not.toContain(img.alt)
    }
    await userEvent.click(screen.getByRole('button', { name: 'Sample Fix' }))
    await waitFor(() => expect(srcs()).toHaveLength(7))
    await userEvent.click(main().querySelector('figure button'))
    const dialog = () => document.querySelector('dialog[open]')
    const first = dialog().querySelector('img').getAttribute('src')
    await userEvent.click(within(dialog()).getByRole('button', { name: 'Next picture' }))
    expect(dialog().querySelector('img').getAttribute('src')).not.toBe(first)
    await userEvent.keyboard('{ArrowLeft}')
    expect(dialog().querySelector('img').getAttribute('src')).toBe(first)
  })
  it('D8 contact', async () => {
    await at('/contact')
    screen.getByRole('button', { name: 'Copy email address' })
    screen.getByRole('form', { name: 'Free site check' })
  })
  it.each(FAQ_PATHS)('D9 faq on %s', async path => {
    const { faqs } = await import('./data/faqs')
    await at(path)
    expect(faqs[path].length).toBeGreaterThanOrEqual(5)
    expect(faqs[path].length).toBeLessThanOrEqual(6)
    for (const { q } of faqs[path]) expect(main().textContent).toContain(q)
    const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].map(s => s.textContent).join('')
    expect(ld).toContain('FAQPage')
    expect(ld).toContain(JSON.stringify(faqs[path][0].q))
    expect((ld.match(/"Person"/g) || []).length).toBeGreaterThanOrEqual(1)
    expect(document.querySelectorAll('meta[name="description"]').length).toBeLessThanOrEqual(1)
    expect(document.querySelectorAll('link[rel="canonical"]')).toHaveLength(1)
  })
  it.each(['/', '/work', '/about', '/gallery'])('D9 no questions block on %s', async path => {
    await at(path)
    expect(main().querySelector('.faq')).toBeNull()
  })
  it('D10 privacy', async () => {
    localStorage.setItem('portfolio-spa:theme', 'dark')
    await at('/privacy')
    expect(screen.getByRole('heading', { level: 1 }).textContent).toMatch(/^Privacy/)
    await userEvent.click(screen.getByRole('button', { name: 'Clear saved theme' }))
    expect(localStorage.getItem('portfolio-spa:theme')).toBeNull()
    expect(document.documentElement.getAttribute('data-theme')).toBe('light')
    expect(screen.getByRole('link', { name: 'Privacy' }).getAttribute('href')).toBe('/privacy')
    expect(document.title).toMatch(/Privacy/)
    expect(main().querySelector('.faq, details')).toBeNull()
  })
  it('D12 noindex and focus', async () => {
    await at('/nothing-here')
    expect(document.querySelector('meta[name="robots"]').content).toContain('noindex')
    await userEvent.click(screen.getAllByRole('link', { name: 'Home' })[0])
    await waitFor(() => expect(document.querySelector('meta[name="robots"]')).toBeNull())
    await waitFor(() => expect(document.activeElement.tagName).toBe('H1'))
  })
  it('global bans', async () => {
    for (const p of [...FAQ_PATHS, '/privacy']) {
      const view = await at(p)
      expect(hrefs().filter(h => /08-case/i.test(h))).toEqual([])
      view.unmount()
    }
  })
})
