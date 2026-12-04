/*
Program name : repos.js
Description  : Filters, sorts and fetches public GitHub repositories for Home.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-04

History
Date          Description                       Programmer name
2026-12-04    Initial Implementation            EPPE
*/

import { repoDenylist } from '../data/repoDenylist.js';

/* GitHub REST endpoint listing public repositories for Evan Exanes. */
const REPOS_URL = 'https://api.github.com/users/evanexanes/repos?per_page=100';

/* Picks non-fork, non-archived, non-denylisted repositories ordered by newest push date. */
export function pickRepos(apiJson, denylist = repoDenylist, limit = 6) {
  if (!Array.isArray(apiJson)) {
    return [];
  }
  const hidden = new Set(denylist);

  return apiJson
    .filter((repo) => repo && !repo.fork && !repo.archived && !hidden.has(repo.name))
    .sort((a, b) => Date.parse(b.pushed_at || 0) - Date.parse(a.pushed_at || 0))
    .slice(0, limit)
    .map((repo) => ({
      name: repo.name,
      description: repo.description,
      url: repo.html_url,
      language: repo.language,
      pushedAt: repo.pushed_at,
    }));
}

/* Fetches public repositories from GitHub and classifies rate-limit or network failures. */
export async function loadRepos(fetchImpl = globalThis.fetch) {
  try {
    const response = await fetchImpl(REPOS_URL);

    if (response.status === 403) {
      return { error: 'rate' };
    }
    if (!response.ok) {
      return { error: 'network' };
    }

    const data = await response.json();
    if (!Array.isArray(data)) {
      return { error: 'network' };
    }

    return { repos: pickRepos(data, repoDenylist) };
  } catch {
    return { error: 'network' };
  }
}
