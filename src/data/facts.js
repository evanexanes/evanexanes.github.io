/*
Program name : facts.js
Description  : Hold the figure strip and the frequently asked questions.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Count figures from the data       EPPE
*/

import { projects } from './projects'
import { certificates } from './certificates'

// Count projects of one kind so the figure stays true when the list changes.
const countOf = kind => String(projects.filter(project => project.kind === kind).length)

// Each figure is counted from this site's own data.
export const figures = [
  { value: String(certificates.length), label: 'certificates', meaning: 'Course and training certificates, each with its PDF.', to: '/about#certificates' },
  { value: countOf('own-site'), label: 'sites of my own', meaning: 'Practice and personal sites, each with its code on GitHub.', to: '/work?category=own-site' },
  { value: countOf('school'), label: 'school projects', meaning: 'Python, Java and web coursework, each linked to its code.', to: '/work?category=school' },
]

// The work history line, used word for word on every page.
export const jobLine = 'Junior Web & Digital Support (remote) for a Swiss web agency, since April 2026'

// Three working habits, in the order they happen.
export const steps = [
  { title: 'Back up first', body: 'I build every change on a copy, never on the live page, so it can be undone.' },
  { title: 'Measure', body: 'I record speed and search readings before and after, with public tools anyone can re-run.' },
  { title: 'Write it down', body: 'Each change gets a short written note, so the next person knows what changed and why.' },
]
