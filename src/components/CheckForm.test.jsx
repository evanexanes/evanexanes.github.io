/*
Program name : CheckForm.test.jsx
Description  : Check what the site check form shows after it sends.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-12

History
Date          Description                       Programmer name
2026-12-12    Initial Implementation            EPPE
*/

import { it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import CheckForm from './CheckForm'
import { links } from '../data/links'

beforeEach(() => { globalThis.fetch = vi.fn() })
afterEach(() => vi.restoreAllMocks())

// Fill the three required fields and press the button.
async function send() {
  render(<MemoryRouter><CheckForm /></MemoryRouter>)
  await userEvent.type(screen.getByLabelText('Name'), 'Test Owner')
  await userEvent.type(screen.getByLabelText('Email address'), 'owner@example.com')
  await userEvent.type(screen.getByLabelText('Website address'), 'example.com')
  await userEvent.click(screen.getByRole('button', { name: 'Send my request' }))
}

it('confirms the request and repeats the two day promise', async () => {
  fetch.mockResolvedValue({ ok: true })
  await send()
  const card = await screen.findByRole('status')
  expect(card).toHaveTextContent('Request sent')
  expect(card).toHaveTextContent('within 2 working days')
})

it('tells the visitor which address the reply comes from and where to look', async () => {
  fetch.mockResolvedValue({ ok: true })
  await send()
  const card = await screen.findByRole('status')
  expect(card).toHaveTextContent(links.find(link => link.label === 'Email').value)
  expect(card).toHaveTextContent(/spam/i)
})

it('offers a next step while the visitor waits', async () => {
  fetch.mockResolvedValue({ ok: true })
  await send()
  const card = await screen.findByRole('status')
  const hrefs = [...card.querySelectorAll('a')].map(a => a.getAttribute('href'))
  expect(hrefs).toContain('/sample-fix')
  expect(hrefs).toContain('/work')
})

it('keeps the form and the typed text when sending fails', async () => {
  fetch.mockResolvedValue({ ok: false })
  await send()
  expect(await screen.findByRole('alert')).toHaveTextContent('That did not send')
  expect(screen.getByLabelText('Name')).toHaveValue('Test Owner')
  expect(screen.queryByText('Request sent')).toBeNull()
})
