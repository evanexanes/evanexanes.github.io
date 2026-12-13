/*
Program name : ServicePage.test.jsx
Description  : Check proof, past work and prices on service pages.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-13

History
Date          Description                       Programmer name
2026-12-13    Initial Implementation            EPPE
2026-12-13    Cover the reference layout          EPPE
2026-12-13    Cover the fuller search page      EPPE
2026-12-13    Test sub-pages as documents       EPPE
2026-12-13    Expect seven questions            EPPE
*/

import { existsSync } from 'node:fs'
import { render, screen, within } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, test } from 'vitest'
import ServicePage from './ServicePage'
import { areaPictures, servicePageForSlug, servicePages } from '../data/servicePages'

// Open one service page at its own address.
function show(slug) {
  return render(<MemoryRouter initialEntries={['/services/' + slug]}><Routes><Route path="/services/:slug" element={<ServicePage />} /></Routes></MemoryRouter>)
}

describe.each(servicePages.map(page => [page.slug, page]))('%s', (slug, page) => {
  test('opens every proof picture full size', () => {
    show(slug)
    expect(screen.getAllByRole('button', { name: /^Open full size:/ })).toHaveLength(areaPictures(page).length)
  })

  test('gives each area its own section with what you get', () => {
    show(slug)
    for (const area of page.areas) {
      const region = screen.getByRole('region', { name: area.heading })
      expect(within(region).getByText('You get:').parentElement.textContent).toContain(area.get)
    }
  })

  test('lists eight things you get', () => {
    show(slug)
    expect(within(screen.getByRole('region', { name: 'What you get' })).getAllByRole('listitem')).toHaveLength(8)
  })

  test('asks a plain question in each area and lists it in the contents', () => {
    show(slug)
    const contents = within(screen.getByRole('navigation', { name: 'On this page' }))
    for (const area of page.areas) {
      const region = screen.getByRole('region', { name: area.heading })
      expect(within(region).getByText(area.question)).toHaveClass('part__question')
      expect(contents.getByRole('link', { name: area.label })).toHaveAttribute('href', '#' + area.id)
    }
  })

  test('reads as a document, without drawn widgets', () => {
    show(slug)
    expect(document.querySelectorAll('.paper .icon, .paper pre, .snippets, .gets, .costs, .card, .figure-strip, .facts')).toHaveLength(0)
    for (const image of document.querySelectorAll('.paper img')) expect(existsSync('public' + new URL(image.src).pathname), image.src).toBe(true)
  })

  test('numbers the steps of the work and states the terms', () => {
    show(slug)
    const how = screen.getByRole('region', { name: 'How the work runs' })
    expect(within(how).getByRole('list').tagName).toBe('OL')
    expect(within(how).getAllByRole('listitem')).toHaveLength(page.how.length)
    const terms = screen.getByRole('region', { name: 'Before you start' })
    for (const [label] of page.terms) expect(terms.textContent).toContain(label)
  })

  test('links each past-work card to its case study', () => {
    show(slug)
    const region = screen.getByRole('region', { name: 'Past work in this area' })
    const addresses = within(region).getAllByRole('link').map(link => link.getAttribute('href'))
    expect(addresses).toEqual(page.work.map(study => '/work/' + study))
  })

  test('keeps one main heading', () => {
    show(slug)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
  })
})

// The free check is always one of the two price rows; the other is the paid line being read.
test.each([
  ['free-site-check', 'free-site-check', 'website-fix'],
  ['website-fix', 'free-site-check', 'website-fix'],
  ['search-and-ai-answers', 'free-site-check', 'search-and-ai-answers'],
])('%s states its two prices and marks itself', (slug, first, second) => {
  show(slug)
  const rows = within(screen.getByRole('region', { name: 'What it costs' })).getByRole('table').querySelectorAll('tbody tr')
  expect(rows).toHaveLength(2)
  ;[first, second].forEach((other, index) => {
    const page = servicePageForSlug(other)
    for (const value of [page.name, page.card.price, page.card.when]) expect(rows[index].textContent).toContain(value)
    expect(rows[index].textContent.includes('this page')).toBe(other === slug)
    expect(rows[index].querySelector('a') === null).toBe(other === slug)
  })
})

describe('the search page', () => {
  const page = servicePageForSlug('search-and-ai-answers')

  test('gives every area a visual', () => {
    show(page.slug)
    expect(page.areas.length).toBeGreaterThanOrEqual(6)
    for (const area of page.areas) {
      const region = screen.getByRole('region', { name: area.heading })
      expect(region.querySelector('img, .record'), area.heading).not.toBeNull()
    }
  })

  test('labels the answer record as a layout with no real names', () => {
    show(page.slug)
    expect(document.querySelector('.record').closest('figure').textContent).toMatch(/layout.*no business is named/i)
  })

  test('answers seven questions', () => {
    show(page.slug)
    expect(document.querySelectorAll('.faq details')).toHaveLength(7)
  })
})

test.each(servicePages.map(page => [page.slug, page]))('%s states every fact beside its title', (slug, page) => {
  show(slug)
  expect([...document.querySelectorAll('.cover .report__facts dt')].map(term => term.textContent)).toEqual(page.facts.map(([label]) => label))
})
