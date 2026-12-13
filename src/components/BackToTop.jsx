/*
Program name : BackToTop.jsx
Description  : Offer a way back to the top of long pages.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-13

History
Date          Description                       Programmer name
2026-12-13    Initial Implementation            EPPE
*/

import { useEffect, useState } from 'react'

// How far down the reader is before the button is worth showing.
const after = 600

// A round button at the bottom right, shown only once the page has been scrolled.
export default function BackToTop() {
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const check = () => setShown(window.scrollY > after)
    check()
    window.addEventListener('scroll', check, { passive: true })
    return () => window.removeEventListener('scroll', check)
  }, [])
  // Scroll up, gently unless the device asks for less motion, and move focus with it.
  const goUp = () => {
    const calm = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' })
    document.getElementById('main')?.focus({ preventScroll: true })
  }
  return shown ? <button type="button" className="to-top" aria-label="Back to top" onClick={goUp}>
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
  </button> : null
}
