/*
Program name : Steps.jsx
Description  : Show the three steps, each with a picture of what it hands over.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-11

History
Date          Description                       Programmer name
2026-12-11    Initial Implementation            EPPE
2026-12-11    Use three pictures, no text       EPPE
2026-12-12    Share the step list               EPPE
*/

import { Link } from 'react-router-dom'
import { ladder } from '../data/site'
import { assetUrl } from '../utils/assetUrl'

// Step 1: a small mail window showing the kind of email that arrives.
function MailWindow() {
  return <div className="rung-shot mail" role="img" aria-label="Example of the email you receive with your site check">
    <div className="mail__bar"><i /><i /><i /></div>
    <div className="mail__page">
      <p className="mail__from"><strong>Evan Exanes</strong> exanesevan@gmail.com</p>
      <p className="mail__title">Your website check: what I found</p>
      <p className="mail__body">Here is the check of your website. Below are the speed, phone layout and search readings, and whether the Fix fits.</p>
    </div>
  </div>
}

// Step 2: a desk photo with the practice site after the Fix on the screen.
function FixPhoto() {
  return <img className="rung-shot" src={assetUrl('steps/fix.webp')} alt="A laptop on a desk showing the practice site after the Fix" width="900" height="600" loading="lazy" />
}

// Step 3: layout sketches, where a rebuild starts.
function RebuildPhoto() {
  return <img className="rung-shot" src={assetUrl('steps/rebuild.webp')} alt="Hand-drawn page layout sketches with a pencil on a desk" width="900" height="600" loading="lazy" />
}

// One picture per step, in ladder order.
const shots = [MailWindow, FixPhoto, RebuildPhoto]

// The three steps, each with its picture. Links, when given, run in ladder order and send a step to the page or work that shows it.
export function LadderList({ links = null }) {
  return <ol className="timeline">
    {ladder.map((step, index) => {
      const Shot = shots[index]
      return <li key={step.title} className={step.fallback ? 'timeline__else' : undefined}>
        <div className="rung">
          <div className="rung__text">
            <h3>{step.title}</h3>
            <p className="price">{step.price}</p>
            <small>{step.when}</small>
            <p>{step.body}</p>
            {links && links[index] ? <div className="actions">{links[index].map(([to, label]) => <Link key={to} className="arrow-link" to={to}>{label}</Link>)}</div> : null}
          </div>
          <Shot />
        </div>
      </li>
    })}
  </ol>
}

// The heading column, then the steps with their pictures.
export default function Steps() {
  return <div className="ladder-band">
    <div className="stack">
      <p className="kicker">How the work runs</p>
      <h2 id="steps-title">The check is free, and you can stop there</h2>
      <p>If you go ahead, the Fix has one price. A rebuild is quoted only when a fix will not do.</p>
      <Link className="arrow-link" to="/services">See what each step includes</Link>
    </div>
    <div className="stack">
      <LadderList />
      <div className="actions"><Link className="button button--primary" to="/contact">Request a free site check</Link></div>
    </div>
  </div>
}
