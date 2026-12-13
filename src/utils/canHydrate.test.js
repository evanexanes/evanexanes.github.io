/*
Program name : canHydrate.test.js
Description  : Check when built markup may be reused.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-13

History
Date          Description                       Programmer name
2026-12-13    Initial Implementation            EPPE
*/

import { describe, expect, it } from 'vitest'
import { canHydrate } from './canHydrate'

const root = (route, filled = true) => ({ dataset: route === null ? {} : { route }, firstElementChild: filled ? {} : null })

describe('canHydrate', () => {
  it('reuses markup built for this address, with or without a trailing slash', () => {
    expect(canHydrate(root('/about'), { pathname: '/about', search: '' })).toBe(true)
    expect(canHydrate(root('/about'), { pathname: '/about/', search: '' })).toBe(true)
    expect(canHydrate(root('/'), { pathname: '/', search: '' })).toBe(true)
  })
  it('draws afresh for another address, a query, or an empty root', () => {
    expect(canHydrate(root('/'), { pathname: '/nope', search: '' })).toBe(false)
    expect(canHydrate(root('/work'), { pathname: '/work', search: '?category=own-site' })).toBe(false)
    expect(canHydrate(root(null, false), { pathname: '/about', search: '' })).toBe(false)
  })
})
