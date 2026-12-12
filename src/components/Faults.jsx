/*
Program name : Faults.jsx
Description  : Show four faults, each with a picture and its result.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-11

History
Date          Description                       Programmer name
2026-12-11    Initial Implementation            EPPE
*/

import { Link } from 'react-router-dom'
import { faults } from '../data/site'
import { assetUrl } from '../utils/assetUrl'

// A text panel beside four picture cards, in the order a visitor meets them.
export default function Faults() {
  return <div className="faults">
    <div className="faults__intro">
      <p className="kicker">Where small sites lose enquiries</p>
      <h2 id="faults-title">Four faults that can cost you enquiries</h2>
      <p>I found all four on a practice company site I built, and measured them before fixing it.</p>
      <p>A visitor has to find you, wait for the page, get around it and reach you. Each step can fail.</p>
      <Link className="arrow-link" to="/sample-fix">See how each one was measured</Link>
      <p className="faults__quote">From the inside, all four look like a quiet inbox.</p>
    </div>
    <ul className="faults__grid">
      {faults.map(fault => <li className="fault" key={fault.title}>
        <img src={assetUrl(fault.image)} alt={fault.alt} width="900" height="600" loading="lazy" />
        <div className="fault__text">
          <h3>{fault.title}</h3>
          <p>{fault.body}</p>
          <p className="fault__after">After the fix: {fault.after}</p>
        </div>
      </li>)}
    </ul>
  </div>
}
