/*
Program name : Audience.jsx
Description  : Show who the Website Fix is for and what it leaves out.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-11

History
Date          Description                       Programmer name
2026-12-11    Initial Implementation            EPPE
*/

import Icon from './Icon'
import { fit } from '../data/site'
import { assetUrl } from '../utils/assetUrl'

// Heading beside the intro, four fit cards, then the exclusions in one line.
export default function Audience() {
  return <div className="fit">
    <div className="fit__head">
      <div className="fit__title">
        <p className="kicker">Who this is for</p>
        <h2 id="audience-title">You run the business and the website too</h2>
      </div>
      <p>When few visitors write to you, finding out why is one more job on your list. Send me your name, email and website address, and within 2 working days I email your speed and search readings and say whether the Fix fits.</p>
    </div>
    <ul className="fit__list">
      {fit.map(item => <li key={item.text}>
        {item.image && <img src={assetUrl(item.image.src)} alt={item.image.alt} width={item.image.width} height={item.image.height} loading="lazy" />}
        <div className="fit__body">
          <Icon name={item.icon} />
          <p>{item.text}</p>
        </div>
      </li>)}
    </ul>
    <p className="fit__limit"><strong>Not covered:</strong> product catalogue shops, full redesigns and monthly upkeep.</p>
  </div>
}
