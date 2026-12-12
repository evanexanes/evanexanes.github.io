/*
Program name : blogPosts.test.js
Description  : Check each post's read time matches the words on its page.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-12

History
Date          Description                       Programmer name
2026-12-12    Initial Implementation            EPPE
*/

import { it, expect } from 'vitest'
import { posts } from './blogPosts.js'

// Count the words a visitor reads in one post: every heading and paragraph.
const wordsIn = post => post.sections.flat().join(' ').split(/\s+/).filter(Boolean).length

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
