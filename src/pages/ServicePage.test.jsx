/*
Program name : ServicePage.test.jsx
Description  : Check proof, past work and prices on service pages.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-13

History
Date          Description                       Programmer name
2026-12-13    Initial Implementation            EPPE
*/

import { render, screen, within } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, test } from 'vitest'
import ServicePage from './ServicePage'
import { ladder } from '../data/site'
import { servicePages } from '../data/servicePages'

// Open one service page at its own address.
function show(slug) {
  return render(<MemoryRouter initialEntries={['/services/' + slug]}><Routes><Route path="/services/:slug" element={<ServicePage />} /></Routes></MemoryRouter>)
}

describe.each(servicePages.map((page, position) => [page.slug, page, position]))('%s', (slug, page, position) => {
  test('opens every proof picture full size', () => {
    show(slug)
    const region = screen.getByRole('region', { name: page.proof.heading })
    expect(within(region).getAllByRole('button', { name: /^Open full size:/ })).toHaveLength(page.proof.pictures.length)
  })

  test('links each past-work card to its case study', () => {
    show(slug)
    const region = screen.getByRole('region', { name: 'Past work in this area' })
    const addresses = within(region).getAllByRole('link').map(link => link.getAttribute('href'))
    expect(addresses).toEqual(page.work.map(study => '/work/' + study))
  })

  test('shows the two prices and marks this page', () => {
    show(slug)
    const region = screen.getByRole('region', { name: 'What it costs' })
    const cards = within(region).getAllByRole('listitem')
    expect(cards).toHaveLength(2)
    cards.forEach((card, index) => {
      for (const value of [ladder[index].title, ladder[index].price, ladder[index].when]) expect(card.textContent).toContain(value)
    })
    expect(cards[position].textContent).toContain('You are here')
    expect(cards[1 - position].textContent).not.toContain('You are here')
    expect(within(region).getByRole('link').getAttribute('href')).toBe('/services/' + servicePages[1 - position].slug)
  })

  test('keeps one main heading and lists the new sections', () => {
    show(slug)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    for (const id of ['pictures-title', 'work-title', 'cost-title']) {
      expect(document.getElementById(id), id).not.toBeNull()
      expect(document.querySelector('a[href="#' + id + '"]'), id).not.toBeNull()
    }
  })
})
