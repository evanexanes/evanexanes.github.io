/*
Program name : RepoList.test.jsx
Description  : Check the repositories widget states, retry and abort.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

import { beforeEach, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import RepoList from './RepoList'

// Two repositories in the shape the GitHub API returns.
const repos = [
  { id: 1, name: 'motopulse', html_url: 'https://github.com/evanexanes/motopulse', description: 'Maintenance reminder', language: 'Python', updated_at: '2026-12-01T00:00:00Z' },
  { id: 2, name: 'nctn-bank-java', html_url: 'https://github.com/evanexanes/nctn-bank-java', description: null, language: 'Java', updated_at: '2026-11-01T00:00:00Z' },
]

beforeEach(() => {
  globalThis.fetch = vi.fn()
})

it('loads on request and lists repos', async () => {
  fetch.mockResolvedValue({ ok: true, json: async () => repos })
  render(<RepoList />)
  await userEvent.click(screen.getByRole('button', { name: 'Show my latest public repositories' }))
  expect(await screen.findByRole('link', { name: 'motopulse' })).toBeInTheDocument()
  expect(screen.getAllByRole('link')).toHaveLength(2)
})

it('shows the empty state', async () => {
  fetch.mockResolvedValue({ ok: true, json: async () => [] })
  render(<RepoList />)
  await userEvent.click(screen.getByRole('button'))
  expect(await screen.findByText('No public repositories yet.')).toBeInTheDocument()
})

it('shows the error state and retries', async () => {
  fetch.mockResolvedValue({ ok: false, status: 403 })
  render(<RepoList />)
  await userEvent.click(screen.getByRole('button'))
  expect(await screen.findByText(/403/)).toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: 'Try again' }))
  expect(fetch).toHaveBeenCalledTimes(2)
})

it('aborts when unmounted mid-request', async () => {
  fetch.mockReturnValue(new Promise(() => {}))
  const { unmount } = render(<RepoList />)
  await userEvent.click(screen.getByRole('button'))
  const { signal } = fetch.mock.calls[0][1]
  expect(signal.aborted).toBe(false)
  unmount()
  expect(signal.aborted).toBe(true)
})
