/*
Program name : filterProjects.js
Description  : Select projects by portfolio category.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-13    Group the work by type            EPPE
*/

import { studyForProject } from '../data/caseStudies'

// Filter value and label for each type of work, in the order the Work page shows them.
export const categories = [
  ['websites', 'Websites'],
  ['search', 'Search'],
  ['apps', 'Apps and programs'],
  ['automation', 'Automation and AI'],
]

// The Home figures link by who the work was for, so those two values stay valid.
export const kinds = { school: 'School projects', 'own-site': 'Sites of my own' }

// A project's type of work comes from its case study.
export const categoryOf = project => studyForProject(project.slug)?.category ?? 'Other'

// Unknown values fall back to the full project list.
export function filterProjects(projects, filter) {
  if (Object.hasOwn(kinds, filter)) return projects.filter(project => project.kind === filter)
  const match = categories.find(([value]) => value === filter)
  return match ? projects.filter(project => categoryOf(project) === match[1]) : projects
}
