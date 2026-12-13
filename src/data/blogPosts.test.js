/*
Program name : blogPosts.test.js
Description  : Check each post's read time matches the words on its page.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-12

History
Date          Description                       Programmer name
2026-12-12    Initial Implementation            EPPE
2026-12-13    Check the article pattern         EPPE
*/

import { it, expect } from 'vitest'
import { posts } from './blogPosts.js'

// Count the words a visitor reads in one post: headings, paragraphs and list items, without link addresses.
const textOf = post => post.sections.flat(2).join(' ')
const wordsIn = post => textOf(post).replace(/\]\([^)]*\)/g, '').split(/\s+/).filter(Boolean).length

it('never states a read time longer than a slow reader (150 words a minute) needs', () => {
  for (const post of posts) {
    const slowest = Math.max(1, Math.ceil(wordsIn(post) / 150))
    expect(post.minutes, post.slug).toBeLessThanOrEqual(slowest)
  }
})

it('states at least one minute, as a whole number', () => {
  for (const post of posts) {
    expect(Number.isInteger(post.minutes), post.slug).toBe(true)
    expect(post.minutes, post.slug).toBeGreaterThanOrEqual(1)
  }
})

it('derives the read time from the text, so editing a post cannot leave a stale figure', () => {
  for (const post of posts) expect(post.minutes, post.slug).toBe(Math.max(1, Math.ceil(wordsIn(post) / 200)))
})

// Each article follows the question-and-answer pattern of the reference.
it('has four articles, each asking a question and opening with the short answer', () => {
  expect(posts).toHaveLength(4)
  for (const post of posts) {
    expect(post.title, post.slug).toMatch(/\?$/)
    expect(post.sections[0][0], post.slug).toBe('The short answer')
    expect(post.sections.at(-1)[0], post.slug).toBe('What to do with the result')
    expect(post.sections.length, post.slug).toBeGreaterThanOrEqual(7)
  }
})

it('runs 900 to 1,400 words', () => {
  for (const post of posts) {
    expect(wordsIn(post), post.slug).toBeGreaterThanOrEqual(900)
    expect(wordsIn(post), post.slug).toBeLessThanOrEqual(1400)
  }
})

it('links primary sources and ends with the free site check', () => {
  for (const post of posts) {
    expect(textOf(post).match(/\]\(https:\/\//g)?.length ?? 0, post.slug).toBeGreaterThanOrEqual(2)
    expect(post.sections.at(-1).flat().join(' '), post.slug).toContain('](/contact)')
  }
})
