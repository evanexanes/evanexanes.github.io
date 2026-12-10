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
*/

import { Link } from 'react-router-dom'
import { assetUrl } from '../utils/assetUrl'

// Audience, a two-part headline, one promise, two actions and the proof.
export default function Hero() {
  return <section className="hero wrap" aria-labelledby="hero-title">
    <p className="kicker">For small service businesses on WordPress, Wix or a template site</p>
    <h1 id="hero-title">Your website fixed in 14 days, <span className="hero__accent">on a copy first</span></h1>
    <p className="lead">I fix slow loading, broken phone layouts, search basics and your enquiry button, then show you the readings before and after.</p>
    <div className="actions">
      <Link className="button button--primary" to="/contact">Request a free site check</Link>
      <Link className="button button--secondary" to="/sample-fix">See the Sample Fix</Link>
    </div>
    <p className="note">Evan Exanes, web developer and SEO specialist. The check is free and you owe nothing afterwards.</p>
    <div className="proof-pair">
      <figure>
        <img src={assetUrl('gallery/samplefix-before-phone.webp')} alt="Practice company home page on a phone before the fix, with no enquiry button" width="780" height="1688" fetchPriority="high" />
        <figcaption>Before: no way to enquire</figcaption>
      </figure>
      <figure>
        <img src={assetUrl('gallery/samplefix-after-phone.webp')} alt="The same page after the fix, with a Free Consultation button" width="780" height="1688" />
        <figcaption>After: an enquiry button</figcaption>
      </figure>
    </div>
    <p className="note">My own practice site, not a client. A copy of it, fixed on 4 December 2026, went from 78 to 85 on PageSpeed and from 5.3 s to 4.0 s to show its main content.</p>
  </section>
}
