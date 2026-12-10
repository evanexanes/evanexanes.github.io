/*
Program name : validateGuestbook.test.js
Description  : Check the guestbook validation rules.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

import { it, expect } from 'vitest'
import { validateGuestbook } from './validateGuestbook'

const empty = { name: '', role: '', part: '', interests: [], note: '' }
const valid = { name: 'Ana', role: 'Other', part: 'Work', interests: [], note: '' }

it('flags the required fields', () => {
  expect(validateGuestbook(empty)).toEqual(expect.objectContaining({ name: expect.any(String), role: expect.any(String), part: expect.any(String) }))
})

it('limits the note to 500 characters', () => {
  expect(validateGuestbook({ ...valid, note: 'x'.repeat(501) })).toHaveProperty('note')
  expect(validateGuestbook({ ...valid, note: 'x'.repeat(500) })).toEqual({})
})

it('trims the name before counting', () => {
  expect(validateGuestbook({ ...valid, name: '  A  ' })).toHaveProperty('name')
})
