/*
Program name : Pages.test.jsx
Description  : Check Home, About, Contact, Credits, Footer and the badge.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Match the new Home page           EPPE
2026-12-11    Expect no Credits in the footer   EPPE
2026-12-12    Match typographic apostrophe      EPPE
2026-12-13    Link schools, remove the tag      EPPE
2026-12-13    Contact has no link list now      EPPE
2026-12-13    Expect the new headlines          EPPE
*/

import fs from 'node:fs'
import { it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import CreditsPage from './pages/CreditsPage'
import Footer from './components/Footer'
import LegacyBadge from './components/LegacyBadge'
import { skills } from './data/skills'
import { links } from './data/links'
import { credits } from './data/credits'
import { visibleChats } from './data/aiChats'

// Render a page inside a router for its links.
function renderIn(node) {
  return render(<MemoryRouter>{node}</MemoryRouter>)
}

it('Home has one h1 with Evan\'s name, role, tagline and a /work CTA', () => {
  renderIn(<HomePage />)
  const h1s = screen.getAllByRole('heading', { level: 1 })
  expect(h1s).toHaveLength(1)
  expect(h1s[0]).toHaveTextContent('Visitors find your website, but few get in touch. Free site check in 2 working days')
  expect(screen.getByText(/then show you the readings before and after/)).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'See all work' })).toHaveAttribute('href', '/work')
})

it('About renders background copy and every skills.js group and item via SkillList', () => {
  renderIn(<AboutPage />)
  expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('You can check every number I give you')
  expect(screen.getByText(/I’m Evan Exanes/)).toBeInTheDocument()
  for (const { group, items } of skills) {
    expect(screen.getByRole('heading', { level: 3, name: group })).toBeInTheDocument()
    for (const item of items) expect(screen.getAllByText(item).length).toBeGreaterThan(0)
  }
})

it('Contact keeps its form and links.js has no tel: or .pdf', () => {
  renderIn(<ContactPage />)
  expect(screen.getByRole('form', { name: 'Free site check' })).toBeInTheDocument()
  expect(links.map(link => link.label)).toEqual(expect.arrayContaining(['Email', 'LinkedIn', 'GitHub']))
  for (const link of links) {
    expect(link.href).toMatch(/^(mailto:|https:)/)
    expect(link.href).not.toMatch(/tel:|\.pdf/)
  }
})

it('Footer renders route links without Credits, plus GitHub and LinkedIn', () => {
  renderIn(<Footer />)
  expect(screen.queryByRole('link', { name: 'Credits' })).toBeNull()
  expect(screen.getByRole('link', { name: 'Privacy' })).toHaveAttribute('href', '/privacy')
  expect(screen.getByRole('link', { name: 'LinkedIn' })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'GitHub' })).toBeInTheDocument()
})

it('LegacyBadge links the college with no toggle and no tag', () => {
  render(<LegacyBadge />)
  expect(screen.getByRole('link', { name: 'Asia Pacific College' })).toHaveAttribute('href', 'https://www.apc.edu.ph')
  expect(screen.queryByRole('button')).toBeNull()
  expect(screen.queryByText('APC')).toBeNull()
})

it('credits every package in package.json and has non-empty font, learning, asset and tool groups', () => {
  const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'))
  const names = credits.map(credit => credit.name)
  for (const dep of [...Object.keys(pkg.dependencies), ...Object.keys(pkg.devDependencies)]) expect(names).toContain(dep)
  for (const kind of ['font', 'learning', 'asset', 'tool']) expect(credits.filter(credit => credit.kind === kind).length).toBeGreaterThan(0)
  renderIn(<CreditsPage />)
  expect(screen.getByRole('heading', { name: 'How I used chat assistants' })).toBeInTheDocument()
  expect(within(screen.getAllByRole('table')[0]).getAllByRole('row').length).toBeGreaterThan(1)
})

it('shows only chats with a link', () => {
  expect(visibleChats([{ label: 'A', href: '' }, { label: 'B', href: 'https://example.com' }])).toHaveLength(1)
})
