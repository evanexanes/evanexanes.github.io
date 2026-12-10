/*
Program name : aiChats.js
Description  : List the public chats that helped plan and debug this site.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

// Links stay empty until the public share links exist; empty ones are hidden.
export const aiChats = [
  { label: 'Architecture and hooks', href: '', usedFor: 'Planning the routes, the theme reducer and the hooks.' },
  { label: 'Debugging and styling', href: '', usedFor: 'Fixing validator errors and the responsive layout.' },
]

// Show only chats that have a real link.
export function visibleChats(chats) {
  return chats.filter(chat => typeof chat.href === 'string' && chat.href.trim() !== '')
}
