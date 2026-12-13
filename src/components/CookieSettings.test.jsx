/*
Program name : CookieSettings.test.jsx
Description  : Check that Analytics waits for the visitor's answer.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-13

History
Date          Description                       Programmer name
2026-12-13    Initial Implementation            EPPE
*/

import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import CookieSettings from './CookieSettings'
import { consentKey, startAnalytics, stopAnalytics } from '../utils/analytics'

// Draws the footer button and bar inside a router.
const show = () => render(<MemoryRouter><CookieSettings /></MemoryRouter>)

afterEach(() => {
  cleanup()
  localStorage.clear()
  document.getElementById('ga4')?.remove()
})

describe('CookieSettings', () => {
  it('loads nothing before an answer and remembers Decline', () => {
    show()
    expect(document.getElementById('ga4')).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Decline' }))
    expect(localStorage.getItem(consentKey)).toBe('denied')
    expect(screen.queryByRole('button', { name: 'Accept' })).toBeNull()
    expect(document.getElementById('ga4')).toBeNull()
  })

  it('remembers Accept and can be reopened from the footer', () => {
    show()
    fireEvent.click(screen.getByRole('button', { name: 'Accept' }))
    expect(localStorage.getItem(consentKey)).toBe('granted')
    fireEvent.click(screen.getByRole('button', { name: 'Cookie settings' }))
    expect(screen.getByRole('button', { name: 'Decline' })).toBeTruthy()
  })

  it('adds one Google script for a real ID and disables it on request', () => {
    startAnalytics('G-TEST000000')
    startAnalytics('G-TEST000000')
    expect(document.querySelectorAll('#ga4')).toHaveLength(1)
    stopAnalytics('G-TEST000000')
    expect(window['ga-disable-G-TEST000000']).toBe(true)
  })
})
