/*
Program name : RepoList.jsx
Description  : Fetch and list public GitHub repositories on request.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-14    Style with Tailwind utilities     EPPE
*/

import { useEffect, useState } from 'react'

// Format the update date the same way on every device.
function formatDate(value) {
  return new Date(value).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

// Load only after the visitor asks, and abort if they leave mid-request.
export default function RepoList({ username = 'evanexanes', limit = 6 }) {
  const [requested, setRequested] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const [status, setStatus] = useState('idle')
  const [repos, setRepos] = useState([])
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (!requested) return
    const controller = new AbortController()

    // Ask the GitHub API and sort the result into a display state.
    async function load() {
      setStatus('loading')
      try {
        const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=${limit}`, {
          headers: { Accept: 'application/vnd.github+json' },
          signal: controller.signal,
        })
        if (!response.ok) throw new Error('GitHub answered with status ' + response.status + '.')
        const data = await response.json()
        setRepos(data)
        setStatus(data.length ? 'success' : 'empty')
      } catch (error) {
        if (error.name === 'AbortError') return
        setMessage(error.message)
        setStatus('error')
      }
    }

    load()
    return () => controller.abort()
  }, [requested, attempt, username, limit])

  if (!requested) {
    return <button type="button" className="button button--secondary" onClick={() => setRequested(true)}>Show my latest public repositories</button>
  }

  return <div className="repos" aria-live="polite">
    {status === 'loading' ? <p role="status">Loading repositories from GitHub</p> : null}
    {status === 'empty' ? <p role="status">No public repositories yet.</p> : null}
    {status === 'error' ? <div className="grid justify-items-start gap-3">
      <p role="status">Could not load the list. {message}</p>
      <button type="button" className="button button--secondary" onClick={() => setAttempt(count => count + 1)}>Try again</button>
    </div> : null}
    {status === 'success' ? <ul className="m-0 grid list-none gap-3 p-0">
      {repos.map(repo => <li key={repo.id} className="grid gap-1 rounded-[var(--radius-control)] border border-solid border-line bg-surface p-4 text-ink">
        <a href={repo.html_url}>{repo.name}</a>
        {repo.description ? <p>{repo.description}</p> : null}
        <small>{repo.language ?? 'No main language'} · updated {formatDate(repo.updated_at)}</small>
      </li>)}
    </ul> : null}
  </div>
}
