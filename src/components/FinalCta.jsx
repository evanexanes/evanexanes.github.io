/*
Program name : FinalCta.jsx
Description  : Close each page with one short call to action.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

import { Link } from 'react-router-dom'

// A role line, one headline, one sentence and one button.
export default function FinalCta() {
  return <section className="final-cta" aria-labelledby="final-cta-title">
    <p className="eyebrow">Evan Exanes, web developer and SEO specialist</p>
    <h2 id="final-cta-title">Want to talk about my work?</h2>
    <p>Send me an email or a LinkedIn message. I work on Manila time, UTC+8.</p>
    <Link className="button button--primary" to="/contact">Contact me</Link>
  </section>
}
