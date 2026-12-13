/*
Program name : RichText.jsx
Description  : Show article text with its inline links.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-13

History
Date          Description                       Programmer name
2026-12-13    Initial Implementation            EPPE
*/

import { Link } from 'react-router-dom'

// Split "a [label](address) b" into plain text and links. Own pages stay inside the app.
export default function RichText({ text }) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, index) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (!match) return part
    const [, label, address] = match
    return address.startsWith('/')
      ? <Link key={index} to={address}>{label}</Link>
      : <a key={index} href={address}>{label}</a>
  })
}
