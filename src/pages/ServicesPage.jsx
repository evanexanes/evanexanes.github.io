/*
Program name : ServicesPage.jsx
Description  : Services: each step priced, the schedule and the limits.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Add the section list              EPPE
2026-12-10    Show a real reading               EPPE
2026-12-11    Mark the rebuild as a fallback    EPPE
2026-12-12    Prioritise the first picture      EPPE
2026-12-12    Add step pictures and links       EPPE
2026-12-12    Give the steps full width         EPPE
*/

import { Link } from 'react-router-dom'
import Block from '../components/Block'
import FigureStrip from '../components/FigureStrip'
import Faq from '../components/Faq'
import FinalCta from '../components/FinalCta'
import Contents from '../components/Contents'
import { LadderList } from '../components/Steps'
import { schedule, outcomes, audience } from '../data/site'
import { faqs } from '../data/faqs'
import { assetUrl } from '../utils/assetUrl'

// Where each step leads: its own page, then the work that shows it.
const stepLinks = [
  [['/services/free-site-check', 'What the free check covers']],
  [['/services/website-fix', 'What the Fix covers'], ['/sample-fix', 'Read the Sample Fix'], ['/work/corporate-website', 'Read the case study']],
  [['/work/blog-website', 'A travel blog I built'], ['/work/ecommerce-website', 'A shop I built']],
]

// Sections listed beside the page.
const sections = [['ladder-title', 'Steps and prices'], ['covers-title', 'What is covered'], ['who-title', 'Who it is for'], ['faq-title', 'Questions']]

// One timeline for the three steps, then the detail of the paid one.
export default function ServicesPage() {
  return <>
    <Block>
      <div className="split">
        <div className="stack">
          <p className="kicker">Services and prices</p>
          <h1>The Website Fix: USD 600, finished in 14 days</h1>
          <p className="lead">I repair slow loading, broken phone layouts, search basics and your enquiry path on a copy first, then show you the readings.</p>
          <div className="actions">
            <Link className="button button--primary" to="/contact">Request a free site check</Link>
            <Link className="button button--secondary" to="/sample-fix">Read the Sample Fix first</Link>
          </div>
        </div>
        <figure className="plain">
          <img className="shot" src={assetUrl('gallery/samplefix-after-pagespeed-mobile.webp')} alt="PageSpeed Insights mobile report for my practice site after the fix, scoring 85 for performance" width="1280" height="1000" fetchPriority="high" />
          <figcaption>The kind of reading you get: my practice site after its fix.</figcaption>
        </figure>
      </div>
      <FigureStrip />
    </Block>

    <div className="with-contents">
      <Contents items={sections} />
      <div className="with-contents__body">
        <Block white labelledBy="ladder-title">
          <div className="stack">
            <h2 id="ladder-title">Each step priced before it starts</h2>
            <p>Start with a free check of your live pages before paying anything.</p>
            <LadderList links={stepLinks} />
          </div>
        </Block>

        <Block labelledBy="covers-title">
          <div className="split">
            <div className="stack">
              <h2 id="covers-title">What the Website Fix covers</h2>
              <ul className="ticks">{outcomes.map(item => <li key={item}>{item}</li>)}</ul>
              <p>If something in the written scope is not done on the copy by the agreed day, you keep what was done and do not pay the second half.</p>
            </div>
            <div className="panel">
              <h3>The 14 days</h3>
              <ul className="rows">{schedule.map(([when, what]) => <li key={when}><strong>{when}.</strong> {what}</li>)}</ul>
            </div>
          </div>
        </Block>

        <Block white labelledBy="who-title">
          <div className="stack">
            <h2 id="who-title">Who this is for, and what sits outside it</h2>
            <ul className="cards cards--4">
              {audience.map(item => <li className="card" key={item.title}><div><h3>{item.title}</h3><p>{item.body}</p></div></li>)}
            </ul>
          </div>
        </Block>

        <Block><Faq items={faqs['/services']} title="Questions about price and timing" /></Block>
      </div>
    </div>
    <FinalCta />
  </>
}
