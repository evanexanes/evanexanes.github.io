/*
Program name : ContactPage.jsx
Description  : Request a free site check.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Add page sections                 EPPE
2026-12-10    Add copy button and questions     EPPE
2026-12-10    Add the site check form           EPPE
2026-12-10    Remove the questions block        EPPE
2026-12-10    Answer questions before sending   EPPE
2026-12-12    Put the form before the steps     EPPE
2026-12-12    Lead with a result headline       EPPE
2026-12-12    Link a real reading               EPPE
2026-12-13    Drop email block and questions    EPPE
2026-12-13    Title steps, balance both halves  EPPE
*/

import { Link } from 'react-router-dom'
import CheckForm from '../components/CheckForm'
import Block from '../components/Block'
import { sampleFix } from '../data/offer'

// The page is the action, so it ends without a closing band. The form comes before the steps so a phone sees it first.
export default function ContactPage() {
  return <>
    <Block>
      <div className="contact-grid">
        <div className="stack contact-head">
          <p className="kicker">Free site check</p>
          <h1>Get your website’s speed and search readings in 2&nbsp;working days</h1>
          <p className="lead">For small business websites. I read only what any visitor can see, so there are no logins to share.</p>
          <p className="contact-proof">A real reading from my own practice site, not a client: the mobile PageSpeed score went from {sampleFix.pageSpeed.before} to {sampleFix.pageSpeed.after} ({sampleFix.pageSpeed.tool}). <Link className="arrow-link" to="/sample-fix">Read the Sample Fix</Link></p>
        </div>
        <CheckForm />
        <div className="contact-steps">
          <h2>After you send your request</h2>
          <ol className="timeline">
            <li><h3 className="price">Inspect live pages</h3><p>Mobile PageSpeed Insights, layout and search basics.</p></li>
            <li><h3 className="price">Written readings</h3><p>The measured numbers by email, within 2 working days.</p></li>
            <li><h3 className="price">Plain recommendation</h3><p>Whether the Fix fits, a rebuild fits, or nothing needs doing.</p></li>
          </ol>
        </div>
      </div>
    </Block>
  </>
}
