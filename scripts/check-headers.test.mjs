/*
Program name : check-headers.test.mjs
Description  : Check accepted and rejected source file headers.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

import { expect, it } from 'vitest'
import { checkHeader } from './check-headers.mjs'

// Build fixtures from the required header lines.
const body = `Program name : App.jsx
Description  : Router, theme colour and project filter.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE`
const good = '/*\n' + body + '\n*/'

// Append a dated change to a block header.
const withRow = (text, description) => text.replace('\n*/', '\n2026-12-10    ' + description + '    EPPE\n*/')

// Replace the first change description.
const goodWithFirstRow = (description) => good.replace('Initial Implementation', description)

// Exercise each public diagnostic and supported delimiter.
it('accepts the template', () => expect(checkHeader(good, 'App.jsx')).toEqual([]))
it('requires the author', () => expect(checkHeader(good.replace(/Author.*\n/, ''), 'App.jsx')).toContain('missing Author: Exanes, Evan Prens'))
it('matches the filename', () => expect(checkHeader(good, 'Main.jsx')).toContain('program name is not Main.jsx'))
it('rejects tool credits in headers', () => expect(checkHeader(good.replace('Router, theme', 'Claude wrote the router'), 'App.jsx')).toContain('header names an AI tool'))
it('rejects a 33-character change', () => expect(checkHeader(withRow(good, 'x'.repeat(33)), 'App.jsx')).toContain('history description over 32 characters: ' + 'x'.repeat(33)))
it('allows a 32-character change', () => expect(checkHeader(withRow(good, 'x'.repeat(32)), 'App.jsx')).toEqual([]))
it('requires the initial implementation row', () => expect(checkHeader(goodWithFirstRow('Setup'), 'App.jsx')).toContain('first history row is not Initial Implementation'))
it('accepts an HTML header', () => expect(checkHeader('<!doctype html>\n<!--\n' + body.replace('App.jsx', 'index.html') + '\n-->', 'index.html')).toEqual([]))
it('accepts a workflow header', () => expect(checkHeader(body.replace('App.jsx', 'deploy.yml').split('\n').map((l) => '# ' + l).join('\n'), 'deploy.yml')).toEqual([]))
it('rejects a missing header', () => expect(checkHeader('const a = 1', 'a.js')).toEqual(['missing header']))
