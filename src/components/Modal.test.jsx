/*
Program name : Modal.test.jsx
Description  : Check the portal dialog, its closing paths and focus return.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

import { StrictMode, useState } from 'react'
import { it, expect, vi } from 'vitest'
import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Modal from './Modal'

// Give the tests a real opener button wired to the modal.
function Harness() {
  const [open, setOpen] = useState(false)
  return <>
    <button type="button" onClick={() => setOpen(true)}>Open</button>
    <Modal isOpen={open} onClose={() => setOpen(false)} title="Project title"><p>Body</p></Modal>
  </>
}

it('renders nothing when closed', () => {
  render(<Modal isOpen={false} onClose={() => {}} title="Project title" />)
  expect(document.getElementById('modal-root')).toBeEmptyDOMElement()
})

it('renders a named dialog in #modal-root', () => {
  render(<Modal isOpen onClose={() => {}} title="Project title"><p>Body</p></Modal>)
  const modalRoot = document.getElementById('modal-root')
  expect(within(modalRoot).getByRole('dialog', { name: 'Project title' })).toBeInTheDocument()
})

it('closes on Escape', () => {
  const onClose = vi.fn()
  render(<Modal isOpen onClose={onClose} title="Project title" />)
  const dialog = within(document.getElementById('modal-root')).getByRole('dialog')
  fireEvent(dialog, new Event('cancel', { cancelable: true }))
  expect(onClose).toHaveBeenCalledTimes(1)
})

it('closes on the Close button', async () => {
  const onClose = vi.fn()
  render(<Modal isOpen onClose={onClose} title="Project title" />)
  await userEvent.click(screen.getByRole('button', { name: 'Close' }))
  expect(onClose).toHaveBeenCalledTimes(1)
})

it('returns focus to the opener', async () => {
  render(<Harness />)
  const opener = screen.getByRole('button', { name: 'Open' })
  opener.focus()
  await userEvent.click(opener)
  await userEvent.click(screen.getByRole('button', { name: 'Close' }))
  expect(document.activeElement).toBe(opener)
})

it('opens under StrictMode without throwing', () => {
  expect(() => render(<StrictMode><Modal isOpen onClose={() => {}} title="Project title" /></StrictMode>)).not.toThrow()
})
