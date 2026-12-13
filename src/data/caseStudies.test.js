/*
Program name : caseStudies.test.js
Description  : Check that every project has a complete, sourced case study.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-12

History
Date          Description                       Programmer name
2026-12-12    Initial Implementation            EPPE
2026-12-13    Add second brain, group by type   EPPE
2026-12-13    Check case study depth            EPPE
*/

import fs from 'node:fs'
import { describe, it, expect } from 'vitest'
import { projects } from './projects'
import { caseStudies, caseStudyForSlug, hasCaseStudy, caseStudyPath } from './caseStudies'

const allText = study => JSON.stringify(study)

describe('coverage', () => {
  it('gives every project a case study', () => {
    for (const project of projects) expect(hasCaseStudy(project.slug), project.slug).toBe(true)
  })
  it('keeps one case study per project and one address per case study', () => {
    expect(caseStudies).toHaveLength(projects.length)
    expect(new Set(caseStudies.map(study => study.slug)).size).toBe(caseStudies.length)
  })
  it('keeps the original three first, in the order the Work page used', () => {
    expect(caseStudies.slice(0, 3).map(study => study.slug)).toEqual(['corporate-website', 'motopulse', 'nctn-bank-java'])
  })
  it('turns a project slug into the address of its case study', () => {
    for (const project of projects) {
      const path = caseStudyPath(project.slug)
      expect(path.startsWith('/work/'), project.slug).toBe(true)
      expect(caseStudyForSlug(path.replace('/work/', '')), project.slug).toBeDefined()
    }
  })
  it('gives the portfolio SEO study a clean address instead of the repository name', () => {
    expect(caseStudyPath('evanexanes.github.io')).not.toContain('.')
  })
  it('returns nothing for a project with no case study', () => {
    expect(hasCaseStudy('not-a-project')).toBe(false)
    expect(caseStudyPath('not-a-project')).toBeNull()
  })
})

describe.each(caseStudies.map(study => [study.slug, study]))('%s', (slug, study) => {
  it('has every field the page template reads', () => {
    for (const key of ['title', 'category', 'opened', 'role', 'kind', 'summary', 'problem', 'source']) expect(study[key], key).toBeTruthy()
    expect(study.skills.length).toBeGreaterThan(0)
    expect(study.tools.length).toBeGreaterThan(0)
    expect(study.diagnosis.heading).toBeTruthy()
    expect(study.diagnosis.text).toBeTruthy()
    expect(study.steps.length).toBeGreaterThanOrEqual(2)
    for (const [when, what] of study.steps) { expect(when).toBeTruthy(); expect(what).toBeTruthy() }
    expect(study.results.length).toBeGreaterThanOrEqual(2)
    for (const [label, value] of study.results) { expect(label).toBeTruthy(); expect(value).toBeTruthy() }
    expect(study.gallery.length).toBeGreaterThan(0)
  })
  it('names a category the Work filter knows', () => {
    expect(['Websites', 'Search', 'Apps and programs', 'Automation and AI']).toContain(study.category)
  })
  it('points at pictures that exist, with size, description and caption', () => {
    for (const picture of [study.hero, ...study.gallery]) {
      expect(fs.existsSync('public/' + picture.src), picture.src).toBe(true)
      expect(picture.width).toBeGreaterThan(0)
      expect(picture.height).toBeGreaterThan(0)
      expect(picture.alt.length).toBeGreaterThan(15)
    }
    for (const picture of study.gallery) expect(picture.caption.length).toBeGreaterThan(10)
  })
  it('links only to the project\'s own public pages', () => {
    const project = projects.find(item => hasCaseStudy(item.slug) && caseStudyPath(item.slug) === '/work/' + slug)
    expect(project, 'a project owns this study').toBeDefined()
    expect(study.links.code).toBe(project.links.code)
    expect(study.links.live).toBe(project.links.live)
  })
  it('follows the site writing rules: no em dashes, no straight apostrophes, no phone or street address', () => {
    const text = allText(study)
    expect(text).not.toContain('—')
    expect(text).not.toMatch(/\w'\w/)
    expect(text).not.toMatch(/\+?\d[\d ()-]{8,}\d/)
  })
  it('writes every date in full, in the same style as the first three studies', () => {
    for (const [when] of study.steps) expect(when).toMatch(/^(Last update, )?(\d{1,2} )?(January|February|March|April|May|June|July|August|September|October|November|December) \d{4}$/)
  })
})

// The approved pilot set the depth: a fuller problem and method, dated steps and several results.
describe.each(caseStudies.map(study => [study.slug, study]))('%s depth', (slug, study) => {
  const sentences = text => text.split(/[.?]\s+(?=[A-Z0-9])/).length
  it('tells the problem and the method in full', () => {
    expect(sentences(study.problem), 'problem').toBeGreaterThanOrEqual(3)
    expect(sentences(study.diagnosis.text), 'method').toBeGreaterThanOrEqual(3)
  })
  it('gives at least three dated steps and four results', () => {
    expect(study.steps.length).toBeGreaterThanOrEqual(3)
    expect(study.results.length).toBeGreaterThanOrEqual(4)
  })
})
