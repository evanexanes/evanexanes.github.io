/*
Program name : FinalCta.jsx
Description  : Close each page with one short call to action.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Follow the reference layout       EPPE
2026-12-10    Fit the closing to each page      EPPE
2026-12-10    Add a second choice on About      EPPE
2026-12-10    Add the role line                 EPPE
2026-12-11    Remove gallery and guestbook      EPPE
2026-12-12    Close the case study pages        EPPE
2026-12-12    Use typographic apostrophes       EPPE
2026-12-12    Close the service pages           EPPE
2026-12-13    Close the search page its way     EPPE
*/

import { Link, useLocation } from 'react-router-dom'

const check = ['/contact', 'Request a free site check']

// Each page closes with the next step its reader is likely to need.
const closings = {
  '/': ["Get your website’s speed and search readings in 2 working days", 'Send your name, email and website address. I reply by email with the readings and tell you whether the Fix fits.', ...check],
  '/services': ['Not sure the Website Fix fits your site?', 'The free check answers that before you pay anything. I reply within 2 working days.', ...check],
  '/services/search-and-ai-answers': ['Can a search engine read your pages?', 'Send your website address. Within 2 working days I email what I can read on it and what is missing.', ...check],
  '/sample-fix': ['Want these readings for your own website?', 'Send the address. I check it and email you the numbers within 2 working days.', '/contact', 'Send my website address'],
  '/work': ['See one fix measured before and after', 'The Sample Fix shows the readings, the commit and what did not improve.', '/sample-fix', 'Read the Sample Fix'],
  '/about': ['The first step is a free site check', 'Send your name, email and website address. Within 2 working days I email your speed and search readings. To see how a fix is measured, read the sample.', ...check, '/sample-fix', 'See the Sample Fix'],
  '/work/*': ['Want your own site checked like this one?', 'Send the address. I measure speed, phone layout and search basics and reply within 2 working days.', ...check],
  '/blog': ['Does your website have one of these problems?', 'Send the address and I reply within 2 working days with what I found.', ...check],
}

// Form, credits and privacy pages end without a sales message.
export default function FinalCta() {
  const { pathname } = useLocation()
  const path = pathname.replace(/\/$/, '') || '/'
  let key = path
  if (path.startsWith('/blog')) key = '/blog'
  if (path.startsWith('/work/')) key = '/work/*'
  if (path.startsWith('/services/') && !closings[path]) key = '/services'
  const closing = closings[key]
  if (!closing) return null
  const [title, text, to, label, otherTo, otherLabel] = closing
  return <section className="block final-cta" aria-labelledby="final-cta-title">
    <div className="wrap final-cta__inner">
      <div>
        <p className="kicker">Evan Exanes, web developer and SEO specialist</p>
        <h2 id="final-cta-title">{title}</h2>
        <p>{text}</p>
      </div>
      <div className="actions">
        <Link className="button button--primary" to={to}>{label}</Link>
        {otherTo ? <Link className="button button--secondary" to={otherTo}>{otherLabel}</Link> : null}
      </div>
    </div>
  </section>
}
