/*
Program name : Hero.jsx
Description  : Open the home page with name, role, facts and two actions.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

import { Link } from 'react-router-dom'
import { jobLine } from '../data/facts'

// Audience line, one heading, the tagline, the facts and two actions.
export default function Hero() {
  return <section className="hero" aria-labelledby="hero-title">
    <p className="eyebrow">For recruiters and developers</p>
    <h1 id="hero-title">Evan Exanes, web developer and SEO specialist</h1>
    <p className="lead">I build websites, then measure their speed and search setup with public tools.</p>
    <p className="hero__facts">BSIT student at Asia Pacific College, class of 2029. {jobLine}.</p>
    <div className="actions">
      <Link className="button button--primary" to="/contact">Contact me</Link>
      <Link className="button button--secondary" to="/work">See my work</Link>
    </div>
  </section>
}
