/*
Program name : Navbar.test.jsx
Description  : Verify the service pages dropdown in the wide header.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-13

History
Date          Description                       Programmer name
2026-12-13    Initial Implementation            EPPE
2026-12-13    Cover the phone menu dropdown     EPPE
*/

import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, test } from 'vitest'
import Navbar from './Navbar'
import { servicePages, servicePath } from '../data/servicePages'

// The header navigation on a page of its own.
const show = () => render(<MemoryRouter><Navbar /><p>Outside</p></MemoryRouter>)
const toggle = () => screen.getByRole('button', { name: 'Service pages' })
const sub = name => within(screen.getByRole('navigation', { name: 'Main' })).queryByRole('link', { name })

describe('the service pages dropdown', () => {
  test('starts closed beside the Services link', () => {
    show()
    expect(screen.getByRole('link', { name: 'Services' })).toHaveAttribute('href', '/services')
    expect(toggle()).toHaveAttribute('aria-expanded', 'false')
    expect(sub('Website Fix')).not.toBeInTheDocument()
  })

  test('opens every service page from the keyboard', async () => {
    show()
    toggle().focus()
    await userEvent.keyboard('{Enter}')
    expect(toggle()).toHaveAttribute('aria-expanded', 'true')
    for (const page of servicePages) expect(sub(page.name)).toHaveAttribute('href', servicePath(page.slug))
  })

  test('closes on Escape and gives focus back to its button', async () => {
    show()
    await userEvent.click(toggle())
    sub('Website Fix').focus()
    await userEvent.keyboard('{Escape}')
    expect(sub('Website Fix')).not.toBeInTheDocument()
    expect(toggle()).toHaveFocus()
  })

  test('opens under the pointer and closes when it leaves', async () => {
    show()
    const user = userEvent.setup()
    await user.hover(screen.getByRole('link', { name: 'Services' }))
    expect(sub('Website Fix')).toBeInTheDocument()
    await user.click(toggle())
    expect(sub('Website Fix')).toBeInTheDocument()
    await user.hover(screen.getByText('Outside'))
    expect(sub('Website Fix')).not.toBeInTheDocument()
  })

  test('closes when focus moves on', async () => {
    show()
    toggle().focus()
    await userEvent.keyboard('{Enter}')
    screen.getByRole('link', { name: 'Work' }).focus()
    await Promise.resolve()
    expect(sub('Website Fix')).not.toBeInTheDocument()
  })

  test('closes once a page is chosen', async () => {
    show()
    await userEvent.click(toggle())
    await userEvent.click(sub('Website Fix'))
    expect(sub('Website Fix')).not.toBeInTheDocument()
  })
})

describe('the phone menu', () => {
  const openMenu = () => userEvent.click(screen.getByRole('button', { name: 'Menu' }))

  test('keeps the service pages closed until its arrow is pressed, and closes them again', async () => {
    show()
    await openMenu()
    expect(sub('Website Fix')).not.toBeInTheDocument()
    await userEvent.click(toggle())
    expect(sub('Website Fix')).toBeInTheDocument()
    await userEvent.click(toggle())
    expect(sub('Website Fix')).not.toBeInTheDocument()
  })

  test('leaves the list open when the reader presses elsewhere in the menu', async () => {
    show()
    await openMenu()
    await userEvent.click(toggle())
    await userEvent.click(screen.getByText('Outside'))
    expect(sub('Website Fix')).toBeInTheDocument()
  })

  test('offers no email line', async () => {
    show()
    await openMenu()
    expect(screen.queryByText(/email me/i)).not.toBeInTheDocument()
  })
})
