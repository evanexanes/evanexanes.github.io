/*
Program name : validateCheck.js
Description  : Check the three required fields of the site check form.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

// Return one message per field that still needs an answer.
export function validateCheck({ name, email, website }) {
  const errors = {}
  if (!name.trim()) errors.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Please enter an email address I can reply to.'
  if (!/^\S+\.\S{2,}$/.test(website.trim())) errors.website = 'Please enter your website address.'
  return errors
}
