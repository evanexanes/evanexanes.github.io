/*
Program name : spa-routes.test.mjs
Description  : Verify generated route copies and document titles.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

import { afterEach, beforeEach, it, expect } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import { writeRouteCopies } from './spa-routes.mjs'
import { navLinks, titleForPath, notFoundTitle } from '../src/data/navLinks.js'

// Build each test site in a fresh temporary directory.
let dir
beforeEach(() => {
  dir = fs.mkdtempSync(path.join(os.tmpdir(), 'routes-'))
  fs.writeFileSync(path.join(dir, 'index.html'), '<html lang="en"></html>')
})
afterEach(() => fs.rmSync(dir, { recursive: true, force: true }))

// Test file contents as well as output paths.
it('writes folder and .html copies per route plus 404.html', () => {
  const copies = writeRouteCopies(dir, ['/', '/work', '/gallery'])
  expect(copies).toEqual(['work/index.html', 'work.html', 'gallery/index.html', 'gallery.html', '404.html'])
  for (const name of copies) expect(fs.readFileSync(path.join(dir, name), 'utf8')).toBe('<html lang="en"></html>')
})
it('skips parameter routes such as /work/:slug', () => expect(writeRouteCopies(dir, ['/work/:slug'])).toEqual(['404.html']))
it('titleForPath matches the root path /', () => expect(titleForPath('/')).toBe(navLinks[0].title))
it('titleForPath matches with or without a trailing slash', () => expect(titleForPath('/work/')).toBe(titleForPath('/work')))
it('titleForPath falls back to the 404 title', () => expect(titleForPath('/nope')).toBe(notFoundTitle))
