/*
Program name : Proof.jsx
Description  : Pitch the Sample Fix beside its pages, then its limits.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-11

History
Date          Description                       Programmer name
2026-12-11    Initial Implementation            EPPE
2026-12-11    Show report pages and notes       EPPE
2026-12-12    Use typographic apostrophes       EPPE
*/

import { Link } from 'react-router-dom'
import Icon from './Icon'
import { evidence } from '../data/site'
import { assetUrl } from '../utils/assetUrl'

// The two pictures drawn by art/proof/pages.py, the back page first.
const pages = [
  ['proof__back', 'proof/report-page-2.webp', 'Report page 2, a table of phone readings. PageSpeed score 78 to 85. Lighthouse blocking time 333 ms to 472 ms, marked worse.'],
  ['proof__front', 'proof/report-page-1.webp', 'Report page 1, the cover: one Website Fix on my own practice site, measured on 4 December 2026.'],
]

// Pitch and pages, then how to check it and what stayed slow, then the request.
export default function Proof() {
  return <div className="proof">
    <div className="proof__top">
      <h2 id="proof-title">See one finished Fix, including what got worse</h2>
      <div className="proof__pages">
        {pages.map(([place, src, alt]) => <img key={src} className={place} src={assetUrl(src)} alt={alt} width="676" height="876" loading="lazy" />)}
      </div>
      <div className="proof__body">
        <h3>The Sample Fix, on my own practice site</h3>
        <p>I built the site for a made-up company, so none of this is client work. I froze the old pages, fixed a copy, then measured both. The whole report is here to read, with no form.</p>
        <Link className="button button--secondary" to="/sample-fix">Read the Sample Fix</Link>
      </div>
    </div>
    <ul className="proof__notes">
      <li>
        <Icon name="search" />
        <h3>Check it yourself</h3>
        <div>
          <p>Google’s reports from before and after are public. So are the old page and the code that changed it.</p>
          <ul className="proof__links">
            {evidence.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}
          </ul>
        </div>
      </li>
      <li>
        <Icon name="gauge" />
        <h3>What did not improve</h3>
        <div>
          <p>Blocking time in Lighthouse rose from 333&nbsp;ms to 472&nbsp;ms, and I have not looked into why. Accessibility stayed at 94. PageSpeed still shows 4.0&nbsp;s for the main content on a phone, which is slow.</p>
        </div>
      </li>
    </ul>
    <Link className="button button--primary proof__ask" to="/contact">Request a free site check</Link>
  </div>
}
