/*
Program name : RepoList.jsx
Description  : On-demand GitHub public repositories loader below the project cards.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-05

History
Date          Description                       Programmer name
2026-12-05    Initial Implementation            EPPE
2026-12-05    Keep persistent status region     EPPE
2026-12-10    Redesign 2: one token block       EPPE
*/

import { useEffect, useState } from 'react';
import { homeCopy } from '../data/homeCopy.js';
import { loadRepos } from '../lib/repos.js';

const GITHUB_PROFILE_URL = 'https://github.com/evanexanes';

const DATE_FORMATTER = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

/* Formats an ISO timestamp into a deterministic UTC date string across locales. */
function formatRepoDate(isoString) {
  if (!isoString) {
    return '';
  }
  const parsed = Date.parse(isoString);
  if (Number.isNaN(parsed)) {
    return '';
  }
  return DATE_FORMATTER.format(new Date(parsed));
}

/* Renders the trigger button and fetches latest public GitHub repos on click. */
export default function RepoList({ copy = homeCopy.repos, fetchImpl }) {
  const [requested, setRequested] = useState(0);
  const [status, setStatus] = useState('idle');
  const [repos, setRepos] = useState([]);

  /* Loads repositories only after the user presses the request button. */
  useEffect(() => {
    if (!requested) {
      return;
    }

    let cancelled = false;
    setStatus('loading');

    /* Queries GitHub via loadRepos and updates the displayed state safely. */
    async function fetchLatestRepos() {
      try {
        const result = await loadRepos(fetchImpl ?? fetch);
        if (cancelled) {
          return;
        }
        if (result && Array.isArray(result.repos) && result.repos.length > 0) {
          setRepos(result.repos);
          setStatus('loaded');
        } else {
          setStatus('error');
        }
      } catch {
        if (!cancelled) {
          setStatus('error');
        }
      }
    }

    fetchLatestRepos();

    return () => {
      cancelled = true;
    };
  }, [requested, fetchImpl]);

  return (
    /* On-demand GitHub repositories disclosure block. */
    <div className="mt-8 pt-6 border-t border-line">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-[10px]">
        <button
          type="button"
          onClick={() => setRequested((count) => count + 1)}
          disabled={status === 'loading'}
          className="inline-flex items-center justify-center min-h-[44px] px-[14px] py-[9px] rounded-control bg-transparent hover:bg-surface text-ink border border-field-border hover:border-ink font-sans text-[15px] font-medium leading-[1.2] cursor-pointer whitespace-normal max-w-full text-center transition-[background-color,border-color] duration-[130ms] hover:duration-200 focus-visible:outline-[3px] focus-visible:outline-denim focus-visible:outline-offset-2 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {copy.button}
        </button>
        <p className="text-muted text-[15px] max-w-[64ch]">{copy.note}</p>
      </div>

      {/* Persistent live region announcing loading, loaded count and error states. */}
      <div role="status" aria-live="polite">
        {status === 'loading' && (
          <p className="mt-3 text-muted text-[15px] max-w-[64ch]">
            {copy.loading}
          </p>
        )}
        {status === 'loaded' && repos.length > 0 && (
          <p className="sr-only">
            {repos.length === 1
              ? 'Loaded 1 repository.'
              : `Loaded ${repos.length} repositories.`}
          </p>
        )}
        {status === 'error' && (
          <div className="mt-[14px] px-[18px] py-[14px] bg-surface border border-line rounded-card text-ink">
            <p className="max-w-[64ch]">
              {copy.error}{' '}
              <a
                href={GITHUB_PROFILE_URL}
                className="font-semibold text-denim hover:text-denim-hover underline underline-offset-[3px] decoration-1 transition-colors duration-150 focus-visible:outline-[3px] focus-visible:outline-denim focus-visible:outline-offset-2 focus-visible:rounded-control"
              >
                {copy.errorLink}
              </a>
            </p>
          </div>
        )}
      </div>

      {/* Repository cards rendered under an h3 heading once loaded. */}
      {status === 'loaded' && repos.length > 0 && (
        <div className="mt-5">
          <h3 className="font-display font-semibold text-ink text-[1.25rem] leading-[1.15] mb-4">
            {copy.h3}
          </h3>
          <ul className="grid grid-cols-3 max-[960px]:grid-cols-2 max-[560px]:grid-cols-1 gap-4 list-none">
            {repos.map((repo) => {
              const updatedDate = formatRepoDate(repo.pushedAt);
              return (
                <li
                  key={repo.name}
                  className="flex flex-col gap-2 min-w-0 p-4 bg-surface border border-line rounded-card"
                >
                  <a
                    href={repo.url}
                    className="inline-flex items-center min-h-[44px] font-display font-semibold text-[1.0625rem] text-denim hover:text-denim-hover underline underline-offset-[3px] decoration-1 break-words transition-colors duration-150 focus-visible:outline-[3px] focus-visible:outline-denim focus-visible:outline-offset-2 focus-visible:rounded-control"
                  >
                    {repo.name}
                  </a>
                  {repo.description && (
                    <p className="text-ink text-[15px] leading-[1.5] max-w-[64ch]">
                      {repo.description}
                    </p>
                  )}
                  <div className="mt-auto pt-2 border-t border-line flex flex-wrap items-center gap-x-3 gap-y-1 text-muted text-[14px]">
                    {repo.language && <span>{repo.language}</span>}
                    {updatedDate && (
                      <span>
                        {copy.updated} {updatedDate}
                      </span>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
