/*
Program name : ContactPage.test.jsx
Description  : Check the contact page order, headline, proof and styles.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-12

History
Date          Description                       Programmer name
2026-12-12    Initial Implementation            EPPE
2026-12-12    Test the phone grid areas         EPPE
2026-12-13    Check the two halves match        EPPE
*/

import fs from 'node:fs'
import { it, expect, describe } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import ContactPage from './ContactPage'
import { sampleFix } from '../data/offer'

const show = () => render(<MemoryRouter><ContactPage /></MemoryRouter>)
const FOLLOWING = Node.DOCUMENT_POSITION_FOLLOWING

describe('contact page order, so a phone sees the form first', () => {
  it('puts the form before the three steps in the document', () => {
    show()
    const form = screen.getByRole('form', { name: 'Free site check' })
    const steps = screen.getByRole('heading', { level: 3, name: 'Inspect live pages' })
    expect(form.compareDocumentPosition(steps) & FOLLOWING).toBeTruthy()
  })
  it('puts the heading and lead before the form', () => {
    show()
    const form = screen.getByRole('form', { name: 'Free site check' })
    const lead = document.querySelector('.lead')
    expect(lead.compareDocumentPosition(form) & FOLLOWING).toBeTruthy()
  })
  it('stacks head, form and steps in one column by default, so nothing overlaps on a phone', () => {
    const css = fs.readFileSync('src/styles/global.css', 'utf8')
    const base = css.match(/\.contact-grid\s*\{([^}]*)\}/)[1]
    expect(base).toMatch(/grid-template-areas:\s*"head"\s+"form"\s+"steps"/)
  })
  it('keeps the steps in the left column beside the form on a wide screen', () => {
    const css = fs.readFileSync('src/styles/global.css', 'utf8')
    expect(css).toMatch(/\.contact-grid\s*\{[^}]*grid-template-areas/)
    expect(css).toMatch(/"head form"\s+"steps form"/)
  })
})

describe('contact page balance, two halves that end together', () => {
  const css = fs.readFileSync('src/styles/global.css', 'utf8')
  it('titles the three steps', () => {
    show()
    const title = screen.getByRole('heading', { level: 2, name: 'After you send your request' })
    expect(title.compareDocumentPosition(screen.getByRole('heading', { level: 3, name: 'Inspect live pages' })) & FOLLOWING).toBeTruthy()
  })
  it('stretches the form to the height of the words beside it on a wide screen', () => {
    expect(css).toMatch(/"head form"\s+"steps form";[^}]*align-items: stretch/)
  })
  it('gives the spare height to the notes box and lets the button fill the form', () => {
    expect(css).toMatch(/\.contact-grid > \.form-card \{[^}]*flex-direction: column/)
    expect(css).toMatch(/\.contact-grid \.form-card \.button \{[^}]*width: 100%/)
  })
})

describe('contact page message', () => {
  it('leads with the result in the headline', () => {
    show()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Get your website’s speed and search readings in 2 working days')
  })
  it('names the audience in the lead', () => {
    show()
    expect(document.querySelector('.lead').textContent).toContain('small business websites')
  })
  it('keeps the offer name as the kicker', () => {
    show()
    expect(screen.getByText('Free site check', { selector: '.kicker' })).toBeInTheDocument()
  })
})

describe('contact page proof', () => {
  it('links a real reading above the form, with its figures from the shared data', () => {
    show()
    const proof = document.querySelector('.contact-proof')
    expect(proof).not.toBeNull()
    expect(within(proof).getByRole('link', { name: /Sample Fix/ })).toHaveAttribute('href', '/sample-fix')
    expect(proof.textContent).toContain(String(sampleFix.pageSpeed.before))
    expect(proof.textContent).toContain(String(sampleFix.pageSpeed.after))
    expect(proof.textContent).toContain('PageSpeed Insights')
    expect(proof.textContent).toMatch(/my own practice site/i)
    const form = screen.getByRole('form', { name: 'Free site check' })
    expect(proof.compareDocumentPosition(form) & FOLLOWING).toBeTruthy()
  })
  it('does not claim a client', () => {
    show()
    const text = document.querySelector('.contact-proof').textContent.replace('not a client', '')
    expect(text).not.toMatch(/client|testimonial|trusted by/i)
  })
})
