/*
Program name : Faq.jsx
Description  : Show questions as disclosures, keeping one open at a time.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Open the first answer             EPPE
*/

import { useState } from 'react'

// Opening one answer closes the one that was open before.
export default function Faq({ items, title = 'Questions people ask' }) {
  const [openIndex, setOpenIndex] = useState(0)

  // Track which disclosure the visitor opened last.
  function handleToggle(index, event) {
    if (event.currentTarget.open) setOpenIndex(index)
    else if (openIndex === index) setOpenIndex(null)
  }

  return <section className="faq" aria-labelledby="faq-title">
    <h2 id="faq-title">{title}</h2>
    {items.map((item, index) =>
      <details key={item.q} open={openIndex === index} onToggle={event => handleToggle(index, event)}>
        <summary>{item.q}</summary>
        <p>{item.a}</p>
      </details>)}
  </section>
}
