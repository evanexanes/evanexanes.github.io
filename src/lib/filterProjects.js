/*
Program name : filterProjects.js
Description  : Filters the Home project cards by category and search query.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-05

History
Date          Description                       Programmer name
2026-12-05    Initial Implementation            EPPE
*/

/* Filters projects by category and case-insensitive query over title, summary and tags. */
export function filterProjects(projects, { category = 'all', query = '' } = {}) {
  const normalizedQuery = String(query ?? '').trim().toLowerCase();

  return projects.filter((project) => {
    if (category && category !== 'all' && project.category !== category) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    const haystack = [project.title, project.summary, ...(project.tags || [])];
    return haystack.some((text) => String(text ?? '').toLowerCase().includes(normalizedQuery));
  });
}
