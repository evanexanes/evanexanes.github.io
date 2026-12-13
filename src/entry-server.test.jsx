/*
Program name : entry-server.test.jsx
Description  : Check the text is in the built HTML.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-13

History
Date          Description                       Programmer name
2026-12-13    Initial Implementation            EPPE
2026-12-13    Expect the new Home headline      EPPE
2026-12-13    Expect the unbroken price         EPPE
*/
// @vitest-environment node

import { describe, expect, test } from 'vitest'
import { render } from './entry-server'
import { servicePages } from './data/servicePages'

describe('pre-rendering', () => {
  test.each([
    ['/', 'Visitors find your website'],
    ['/services', 'The Website Fix: USD\u00a0600'],
    ['/services/search-and-ai-answers', servicePages[2].heading],
    ['/sample-fix', 'One Website Fix, measured before and after'],
    ['/work/motopulse', 'ranks open motorcycle jobs'],
    ['/about', '<h1'],
  ])('%s is written out with its main heading', async (route, words) => {
    const html = await render(route)
    expect(html.match(/<h1/g)).toHaveLength(1)
    expect(html).toContain(words)
    expect(html).not.toContain('Loading page')
    expect(html).not.toContain('<script')
  })
})
