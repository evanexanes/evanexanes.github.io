/*
Program name : Hero.jsx
Description  : Open the home page with name, role, facts and two actions.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Follow the reference layout       EPPE
2026-12-10    Show the readings under hero      EPPE
2026-12-10    Lead with before and after        EPPE
2026-12-10    Lead with a full-width photo      EPPE
*/

import { Link } from 'react-router-dom'
import { assetUrl } from '../utils/assetUrl'

// Audience, a two-part headline, one promise, two actions and the proof.
export default function Hero() {
  return <section className="hero-photo" aria-labelledby="hero-title">
    <img className="hero-photo__bg" src={assetUrl('hero/fixing-code.webp')} alt="" width="1400" height="933" fetchPriority="high" />
    <div className="wrap hero-photo__inner">
      <div className="stack">
        <p className="kicker">For small service businesses on WordPress, Wix or a template site</p>
        <h1 id="hero-title">Your website fixed in 14 days, <span className="hero__accent">on a copy first</span></h1>
        <p className="lead">I fix slow loading, broken phone layouts, search basics and your enquiry button, then show you the readings before and after.</p>
        <div className="actions">
          <Link className="button button--primary" to="/contact">Request a free site check</Link>
          <Link className="button button--secondary" to="/sample-fix">See the Sample Fix</Link>
        </div>
        <p className="note">Evan Exanes, web developer and SEO specialist. The check is free and you owe nothing afterwards.</p>
      </div>
      <div className="hero-photo__proof">
        <p><strong>78 → 85</strong> PageSpeed score on a phone</p>
        <p><strong>5.3 s → 4.0 s</strong> until the main content shows</p>
        <small>My own practice site, not a client, fixed on 4 December 2026.</small>
      </div>
    </div>
  </section>
}
