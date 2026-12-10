/*
Program name : FinalCta.jsx
Description  : Close each page with one short call to action.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Follow the reference layout       EPPE
*/

import { Link } from 'react-router-dom'

// A role line, one headline, one sentence and one button.
export default function FinalCta() {
  return <section className="block final-cta" aria-labelledby="final-cta-title">
    <div className="wrap final-cta__inner">
      <div>
        <p className="kicker">Evan Exanes, web developer and SEO specialist</p>
        <h2 id="final-cta-title">Get your website's speed and search readings in 2 working days</h2>
        <p>Send your name, email and website address. I reply by email with the readings and tell you whether the Fix fits.</p>
      </div>
      <Link className="button button--primary" to="/contact">Request a free site check</Link>
    </div>
  </section>
}
