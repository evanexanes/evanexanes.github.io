/*
Program name : setup.js
Description  : Prepare the browser environment for component tests.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-11    Stub video playback for tests     EPPE
*/

import { beforeEach, afterEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'

// Supply browser APIs and shell elements outside the rendered React tree.
window.scrollTo = vi.fn()
window.matchMedia = vi.fn(() => ({ matches: false, media: '', addEventListener: vi.fn(), removeEventListener: vi.fn() }))
beforeEach(() => {
  if (!document.getElementById('modal-root')) {
    const root = document.createElement('div')
    root.id = 'modal-root'
    document.body.append(root)
  }
  if (!document.querySelector('meta[name="theme-color"]')) {
    const meta = document.createElement('meta')
    meta.name = 'theme-color'
    document.head.append(meta)
  }
})

// Model dialog state when the test browser lacks native modal methods.
if (!HTMLDialogElement.prototype.showModal) {
  HTMLDialogElement.prototype.showModal = function showModal() {
    if (this.hasAttribute('open')) throw new DOMException('Dialog is already open', 'InvalidStateError')
    this.setAttribute('open', '')
  }
  HTMLDialogElement.prototype.close = function close() {
    this.removeAttribute('open')
    this.dispatchEvent(new Event('close'))
  }
}

// The test browser cannot play media, so give video quiet stand-ins.
HTMLMediaElement.prototype.play = () => Promise.resolve()
HTMLMediaElement.prototype.pause = () => {}

// Reset component effects, preferences and spies between tests.
afterEach(() => {
  cleanup()
  localStorage.clear()
  document.documentElement.removeAttribute('data-theme')
  vi.restoreAllMocks()
  window.scrollTo.mockClear()
})
