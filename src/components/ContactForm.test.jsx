/*
Program name : ContactForm.test.jsx
Description  : Check guestbook controls, errors, focus and the alert.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

import { beforeEach, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ContactForm from './ContactForm'

beforeEach(() => {
  vi.spyOn(window, 'alert').mockImplementation(() => {})
})

it('has text, textarea, select, checkbox and radio controls', () => {
  render(<ContactForm />)
  expect(screen.getAllByRole('textbox')).toHaveLength(2)
  expect(screen.getByRole('combobox')).toBeInTheDocument()
  expect(screen.getAllByRole('checkbox').length).toBeGreaterThan(0)
  expect(screen.getAllByRole('radio').length).toBeGreaterThan(0)
})

it('blocks an empty submit and focuses the name field', async () => {
  render(<ContactForm />)
  await userEvent.click(screen.getByRole('button', { name: 'Sign the guestbook' }))
  const name = screen.getByLabelText('Your name')
  expect(window.alert).not.toHaveBeenCalled()
  expect(name).toHaveFocus()
  expect(name).toHaveAttribute('aria-invalid', 'true')
})

it('links the error text only while it exists', async () => {
  render(<ContactForm />)
  const name = screen.getByLabelText('Your name')
  expect(name).not.toHaveAttribute('aria-describedby')
  await userEvent.click(screen.getByRole('button', { name: 'Sign the guestbook' }))
  const id = name.getAttribute('aria-describedby')
  expect(document.getElementById(id)).not.toBeNull()
  await userEvent.type(name, 'Ana')
  await userEvent.selectOptions(screen.getByRole('combobox'), 'Other')
  await userEvent.click(screen.getByRole('radio', { name: 'Work' }))
  await userEvent.click(screen.getByRole('button', { name: 'Sign the guestbook' }))
  expect(name).not.toHaveAttribute('aria-describedby')
})

it('alerts a summary and resets on a valid submit', async () => {
  render(<ContactForm />)
  await userEvent.type(screen.getByLabelText('Your name'), 'Ana')
  await userEvent.selectOptions(screen.getByRole('combobox'), 'Developer or tech peer')
  await userEvent.click(screen.getByRole('radio', { name: 'Gallery' }))
  await userEvent.click(screen.getByRole('checkbox', { name: 'Live demos' }))
  await userEvent.click(screen.getByRole('button', { name: 'Sign the guestbook' }))
  expect(window.alert).toHaveBeenCalledTimes(1)
  expect(window.alert.mock.calls[0][0]).toContain('Ana')
  expect(screen.getByLabelText('Your name')).toHaveValue('')
})

it('does not navigate on submit', async () => {
  const before = window.location.pathname
  render(<ContactForm />)
  await userEvent.click(screen.getByRole('button', { name: 'Sign the guestbook' }))
  expect(window.location.pathname).toBe(before)
})
