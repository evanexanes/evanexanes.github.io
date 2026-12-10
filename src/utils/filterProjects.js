/*
Program name : filterProjects.js
Description  : Select projects by portfolio category.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

// Unknown categories fall back to the full project list.
export function filterProjects(projects, filter) {
  if (filter === 'school' || filter === 'own-site') return projects.filter(project => project.kind === filter)
  return projects
}
