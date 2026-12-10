/*
Program name : validateGuestbook.js
Description  : Check guestbook answers and return one message per field.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

// An empty result means every answer is valid.
export function validateGuestbook({ name, role, part, note }) {
  const errors = {}
  const trimmed = (name ?? '').trim()
  if (trimmed.length < 2 || trimmed.length > 60) errors.name = 'Enter your name, 2 to 60 characters.'
  if (!role) errors.role = 'Choose who you are.'
  if (!part) errors.part = 'Choose the part you looked at most.'
  if ((note ?? '').length > 500) errors.note = 'Keep the note to 500 characters or fewer.'
  return errors
}
