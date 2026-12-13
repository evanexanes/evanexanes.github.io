/*
Program name : Outcomes.jsx
Description  : Show the Website Fix as a written scope sheet.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-11

History
Date          Description                       Programmer name
2026-12-11    Initial Implementation            EPPE
2026-12-11    Show the report in a laptop       EPPE
2026-12-13    Name the tools in the alt text    EPPE
2026-12-13    Describe the new report capture   EPPE
*/

import { Link } from 'react-router-dom'
import Icon from './Icon'
import { scope } from '../data/site'
import { assetUrl } from '../utils/assetUrl'

// Two parts of one sheet: what changes on the site, then what the owner keeps.
export default function Outcomes() {
  return <div className="scope">
    <div className="scope__head">
      <h2 id="outcome-title">What the Website Fix gets you</h2>
      <p>One fixed job on the site you already have. Every item is agreed in writing before you pay.</p>
    </div>
    <div className="sheet">
      <div className="sheet__parts">
        {scope.map(part => <section className={'sheet__part sheet__part--' + part.id} aria-labelledby={'scope-' + part.id} key={part.id}>
          <h3 id={'scope-' + part.id}>{part.title}</h3>
          <ul>
            {part.items.map(item => <li key={item.title}>
              <Icon name={item.icon} />
              <div>
                <h4>{item.title}</h4>
                <p>{item.body}</p>
              </div>
            </li>)}
          </ul>
        </section>)}
      </div>
      <p className="sheet__limit"><strong>Not promised:</strong> rankings or a set number of leads.</p>
    </div>
    {/* The written report itself: a laptop on wide screens, a phone on narrow ones. */}
    <figure className="device">
      <div className="device__frame">
        <picture>
          <source media="(max-width: 39.99em)" srcSet={assetUrl('proof/samplefix-report-phone.webp')} width="390" height="760" />
          <img src={assetUrl('proof/samplefix-report-laptop.webp')} alt="The Sample Fix report summary: no enquiry button on the first phone screen, fixed; main content after 5.3 seconds, 3.1 in Lighthouse, partly fixed; no page descriptions, all 7 now described" width="1280" height="800" loading="lazy" />
        </picture>
      </div>
      <figcaption>
        <p>From my practice site, 4 December 2026. Two readings did not improve: blocking time rose, and accessibility stayed the same.</p>
        <Link className="arrow-link" to="/sample-fix">Read the Sample Fix</Link>
      </figcaption>
    </figure>
  </div>
}
