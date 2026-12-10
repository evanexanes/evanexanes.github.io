/*
Program name : WorkWithMe.jsx
Description  : Offer business owners a separate, quieter path.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

import SampleFixCard from './SampleFixCard'
import { offerSteps, offerAudience } from '../data/offer'
import { liveUrl } from '../data/liveSite'

// The business path never takes the filled button.
export default function WorkWithMe() {
  return <section className="band" aria-labelledby="home-offer-title">
    <h2 id="home-offer-title">Work with me</h2>
    <p>{offerAudience}</p>
    <ol className="steps">{offerSteps.map(step => <li key={step.title}><h3>{step.title}</h3><p>{step.body}</p></li>)}</ol>
    <SampleFixCard />
    <div className="actions">
      <a className="button button--secondary" href={liveUrl('07-contact.html')}>Request a free site check</a>
      <a href={liveUrl('services.html')}>How the Website Fix works</a>
    </div>
  </section>
}
