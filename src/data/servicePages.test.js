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
2026-12-13    Cover the reference layout          EPPE
2026-12-13    Drop the label above the title    EPPE
*/

import { describe, it, expect } from 'vitest'
import fs from 'node:fs'
import { servicePages, servicePageForSlug, servicePath, areaPictures, serviceQuestions } from './servicePages'
import { ladder, schedule, outcomes } from './site'
import { sampleFix } from './offer'
import { caseStudyForSlug } from './caseStudies'

const text = page => JSON.stringify(page)
const each = () => servicePages.map(page => [page.slug, page])

describe('the service pages', () => {
  it('exist for the free check, the Website Fix and the search line', () => {
    expect(servicePages.map(page => page.slug)).toEqual(['free-site-check', 'website-fix', 'search-and-ai-answers'])
    expect(servicePath('website-fix')).toBe('/services/website-fix')
    expect(servicePageForSlug('nope')).toBeUndefined()
  })
  it.each(each())('%s carries every field the template reads', (slug, page) => {
    for (const key of ['name', 'heading', 'description', 'lead', 'proofNote']) expect(page[key], key).toBeTruthy()
    for (const key of ['price', 'when', 'body']) expect(page.card[key], key).toBeTruthy()
    expect(page.description.length).toBeLessThanOrEqual(160)
    expect(page.facts.length).toBeGreaterThanOrEqual(3)
    expect(page.areas.length).toBeGreaterThanOrEqual(3)
    for (const area of page.areas) {
      expect(area.id.endsWith('-title'), area.id).toBe(true)
      for (const key of ['heading', 'text', 'get']) expect(area[key], area.id + ' ' + key).toBeTruthy()
    }
    expect(page.gets).toHaveLength(8)
    expect(page.how.length).toBeGreaterThanOrEqual(4)
    expect(page.terms.length).toBeGreaterThanOrEqual(2)
    expect(page.questions.length).toBeGreaterThanOrEqual(2)
  })
  it.each(each())('%s asks only questions the site answers', (slug, page) => {
    const known = serviceQuestions.map(item => item.q)
    for (const question of page.questions) expect(known, question).toContain(question)
  })
  it.each(each())('%s follows the writing rules', (slug, page) => {
    expect(text(page)).not.toContain('—')
    expect(text(page)).not.toMatch(/\w'\w/)
    expect(text(page)).not.toMatch(/\+?\d[\d ()-]{8,}\d/)
  })
})

describe('the free site check page', () => {
  const page = servicePageForSlug('free-site-check')
  it('uses the ladder wording for price, reply time and what is sent', () => {
    expect(page.lead).toBe(ladder[0].body)
    expect(page.card).toEqual({ price: ladder[0].price, when: ladder[0].when, body: ladder[0].body })
  })
  it('says no logins are needed and promises no rankings', () => {
    expect(text(page)).toMatch(/no logins/i)
    expect(text(page)).toMatch(/rankings/i)
  })
  it('does not state the Website Fix price as its own', () => {
    expect(page.facts.map(fact => fact.join(' ')).join(' ')).not.toContain(ladder[1].price)
  })
})

describe('the Website Fix page', () => {
  const page = servicePageForSlug('website-fix')
  it('uses the ladder wording for the price and the lead', () => {
    expect(page.lead).toBe(ladder[1].body)
    expect(page.card.price).toBe(ladder[1].price)
    expect(page.facts.map(fact => fact.join(' ')).join(' ')).toContain(ladder[1].price)
  })
  it('lists every covered outcome and every day of the schedule, word for word', () => {
    const gets = page.gets.map(([, line]) => line)
    for (const outcome of outcomes) expect(gets).toContain(outcome)
    for (const [when, what] of schedule) expect(page.how).toContainEqual([when, what])
  })
  it('states the payment split and the repair promise exactly as the questions do', () => {
    expect(text(page)).toContain('USD 300')
    expect(text(page)).toContain('within 3 working days')
  })
  it('quotes the Sample Fix reading from the shared offer data', () => {
    expect(text(page)).toContain(sampleFix.before + ' before')
    expect(text(page)).toContain(sampleFix.after + ' after')
  })
})

describe('the search basics and AI answers page', () => {
  const page = servicePageForSlug('search-and-ai-answers')
  it('publishes no number as its price', () => {
    expect(page.card.price).toBe('Quoted in writing')
    expect(text(page)).not.toMatch(/USD/)
  })
  it('promises neither a ranking nor a place in an AI answer', () => {
    expect(text(page)).toMatch(/no ranking/i)
    expect(text(page)).toMatch(/AI answer/)
  })
})

// Proof and past work point at real files and real case studies.
describe('proof pictures and past work', () => {
  it.each(each())('%s shows pictures that exist in public', (slug, page) => {
    const pictures = areaPictures(page)
    expect(pictures.length).toBeGreaterThanOrEqual(1)
    for (const picture of pictures) {
      expect(fs.existsSync('public/' + picture.src), picture.src).toBe(true)
      for (const key of ['alt', 'caption', 'width', 'height']) expect(picture[key], picture.src + ' ' + key).toBeTruthy()
    }
  })
  it.each(each())('%s lists only case studies that exist', (slug, page) => {
    expect(page.work.length).toBeGreaterThanOrEqual(2)
    for (const study of page.work) expect(caseStudyForSlug(study), study).toBeTruthy()
  })
  it('says the pictures come from my own sites, not from clients', () => {
    for (const page of servicePages) expect(page.proofNote).toMatch(/my own .*site.*not from client work/)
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
