/*
Program name : CookieSettings.jsx
Description  : Bottom bar that asks before Google Analytics is loaded.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-13    Show the notice as a bar          EPPE
2026-12-13    Keep the answer on this device    EPPE
2026-12-13    Ask consent for Analytics        EPPE
*/

import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { savedConsent, saveConsent, startAnalytics, stopAnalytics } from '../utils/analytics'

// The bar shows until the visitor answers; the footer button brings it back.
export default function CookieSettings() {
  const [open, setOpen] = useState(false)

  // Read the answer after the page is in the browser, so the prebuilt pages stay identical.
  useEffect(() => {
    const answer = savedConsent()
    if (answer === 'granted') startAnalytics()
    else if (answer !== 'denied') setOpen(true)
  }, [])

  // Accept or decline, keep the answer and hide the bar.
  const choose = answer => {
    saveConsent(answer)
    if (answer === 'granted') startAnalytics()
    else stopAnalytics()
    setOpen(false)
  }

  return <>
    <button type="button" className="footer-button" onClick={() => setOpen(true)}>Cookie settings</button>
    {open ? <section className="cookie-bar" aria-labelledby="cookie-title">
      <div className="wrap cookie-bar__inner">
        <div className="cookie-bar__text">
          <h2 id="cookie-title" className="sr-only">Cookie settings</h2>
          <p>May I count your visit? Google Analytics shows me which pages people read and which lead to a free site check. It sets cookies, so it loads only if you select Accept.</p>
          <p><Link to="/privacy">Read the privacy notice</Link></p>
        </div>
        <div className="cookie-bar__actions">
          <button type="button" className="button button--primary" onClick={() => choose('granted')}>Accept</button>
          <button type="button" className="button button--primary" onClick={() => choose('denied')}>Decline</button>
        </div>
      </div>
    </section> : null}
  </>
}
