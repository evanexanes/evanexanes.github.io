/*
Program name : Contents.jsx
Description  : List a long page's sections and mark the one being read.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

import { useEffect, useState } from 'react'

// Each item is a [heading id, label] pair.
export default function Contents({ items }) {
  const [current, setCurrent] = useState(items[0][0])

  // The current section is the last heading that has reached the top area.
  useEffect(() => {
    function handleScroll() {
      let active = items[0][0]
      for (const [id] of items) {
        const heading = document.getElementById(id)
        if (heading && heading.getBoundingClientRect().top <= 160) active = id
      }
      setCurrent(active)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [items])

  return <nav className="page-contents" aria-label="On this page">
    <ul>{items.map(([id, label]) => <li key={id}>
      <a href={'#' + id} aria-current={current === id ? 'location' : undefined} onClick={() => setCurrent(id)}>{label}</a>
    </li>)}</ul>
  </nav>
}
