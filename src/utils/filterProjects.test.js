/*
Program name : filterProjects.test.js
Description  : Check filtering and the portfolio project data.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

import { expect, it } from 'vitest'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { filterProjects } from './filterProjects'
import { projects } from '../data/projects'

// Explicit fixtures cover mixed categories and unknown selections.
const sample = [{ kind: 'school' }, { kind: 'own-site' }]
it('shows every project for all', () => expect(filterProjects(sample, 'all')).toHaveLength(2))
it('selects only school projects', () => expect(filterProjects(sample, 'school')).toEqual([sample[0]]))
it('shows all for unknown filters', () => expect(filterProjects(sample, 'nope')).toHaveLength(2))
it('includes a documented course project and existing images', () => {
  expect(projects.some(p => /USERDES|WEBPROG/i.test(p.course) && p.summary && p.tech.length && (p.links.live || p.links.code))).toBe(true)
  for (const project of projects.filter(p => p.image)) expect(existsSync(join('public', project.image.src))).toBe(true)
})
