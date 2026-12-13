/*
Program name : servicePages.test.js
Description  : Check the two service pages repeat only the published offer.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-12

History
Date          Description                       Programmer name
2026-12-12    Initial Implementation            EPPE
2026-12-12    Test build-safe data imports      EPPE
2026-12-13    Test proof and past work          EPPE
*/

import { describe, it, expect } from 'vitest'
import fs from 'node:fs'
import { servicePages, servicePageForSlug, servicePath } from './servicePages'
import { ladder, schedule, outcomes } from './site'
import { faqs } from './faqs'
import { sampleFix } from './offer'
import { caseStudyForSlug } from './caseStudies'

const text = page => JSON.stringify(page)

describe('the two service pages', () => {
  it('exist for the free check and the Website Fix, in ladder order', () => {
    expect(servicePages.map(page => page.slug)).toEqual(['free-site-check', 'website-fix'])
    expect(servicePath('website-fix')).toBe('/services/website-fix')
    expect(servicePageForSlug('nope')).toBeUndefined()
  })
  it.each(servicePages.map(page => [page.slug, page]))('%s carries every field the template reads', (slug, page) => {
    for (const key of ['name', 'kicker', 'heading', 'description', 'lead']) expect(page[key], key).toBeTruthy()
    expect(page.description.length).toBeLessThanOrEqual(160)
    expect(page.facts.length).toBeGreaterThanOrEqual(3)
    expect(page.sections.length).toBeGreaterThanOrEqual(3)
    for (const section of page.sections) {
      expect(section.id.endsWith('-title'), section.id).toBe(true)
      expect(section.heading).toBeTruthy()
      expect(Boolean(section.items || section.rows || section.text), section.id).toBe(true)
    }
    expect(page.questions.length).toBeGreaterThanOrEqual(2)
  })
  it.each(servicePages.map(page => [page.slug, page]))('%s asks only questions the site already answers', (slug, page) => {
    const known = faqs['/services'].map(item => item.q)
    for (const question of page.questions) expect(known, question).toContain(question)
  })
  it.each(servicePages.map(page => [page.slug, page]))('%s follows the writing rules', (slug, page) => {
    expect(text(page)).not.toContain('—')
    expect(text(page)).not.toMatch(/\w'\w/)
    expect(text(page)).not.toMatch(/\+?\d[\d ()-]{8,}\d/)
  })
})

describe('the free site check page', () => {
  const page = servicePageForSlug('free-site-check')
  it('uses the ladder wording for price, reply time and what is sent', () => {
    expect(page.lead).toBe(ladder[0].body)
    const body = text(page)
    expect(body).toContain(ladder[0].price)
    expect(body).toContain(ladder[0].when)
  })
  it('says no logins are needed and promises no rankings', () => {
    const body = text(page)
    expect(body).toMatch(/no logins/i)
    expect(body).toMatch(/rankings/i)
  })
  it('does not state the Website Fix price as its own', () => {
    expect(page.facts.map(fact => fact.join(' ')).join(' ')).not.toContain(ladder[1].price)
  })
})

describe('the Website Fix page', () => {
  const page = servicePageForSlug('website-fix')
  it('uses the ladder wording for the price and the lead', () => {
    expect(page.lead).toBe(ladder[1].body)
    expect(page.facts.map(fact => fact.join(' ')).join(' ')).toContain(ladder[1].price)
  })
  it('lists every covered outcome and every day of the schedule, word for word', () => {
    const items = page.sections.flatMap(section => section.items || [])
    for (const outcome of outcomes) expect(items).toContain(outcome)
    const rows = page.sections.flatMap(section => section.rows || [])
    for (const [when, what] of schedule) expect(rows).toContainEqual([when, what])
  })
  it('states the payment split and the repair promise exactly as the questions do', () => {
    const body = text(page)
    expect(body).toContain('USD 300')
    expect(body).toContain('within 3 working days')
  })
  it('quotes the Sample Fix reading from the shared offer data', () => {
    const body = text(page)
    expect(body).toContain(sampleFix.before + ' before')
    expect(body).toContain(sampleFix.after + ' after')
  })
})

// Proof and past work point at real files and real case studies.
describe('proof pictures and past work', () => {
  it.each(servicePages.map(page => [page.slug, page]))('%s shows pictures that exist in public', (slug, page) => {
    expect(page.proof.pictures.length).toBeGreaterThanOrEqual(2)
    for (const picture of page.proof.pictures) {
      expect(fs.existsSync('public/' + picture.src), picture.src).toBe(true)
      for (const key of ['alt', 'caption', 'width', 'height']) expect(picture[key], picture.src + ' ' + key).toBeTruthy()
    }
  })
  it.each(servicePages.map(page => [page.slug, page]))('%s lists only case studies that exist', (slug, page) => {
    expect(page.work.length).toBeGreaterThanOrEqual(2)
    for (const study of page.work) expect(caseStudyForSlug(study), study).toBeTruthy()
  })
  it('says the pictures come from a practice site', () => {
    for (const page of servicePages) expect(page.proof.note).toMatch(/my own practice site/)
  })
})

// The build script loads these files with plain Node, which needs the file extension that Vite does not.
describe('data files used by the build script', () => {
  const files = fs.readdirSync('src/data').filter(name => name.endsWith('.js') && !name.includes('.test.'))
  it.each(files)('%s imports its siblings with a .js extension', name => {
    const imports = [...fs.readFileSync('src/data/' + name, 'utf8').matchAll(/from '(\.[^']+)'/g)].map(match => match[1])
    for (const path of imports) expect(path.endsWith('.js') || path.endsWith('.json'), name + ' imports ' + path).toBe(true)
  })
})
