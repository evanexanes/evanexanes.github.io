/*
Program name : PriceCards.jsx
Description  : Show the free check and the Website Fix prices.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-13

History
Date          Description                       Programmer name
2026-12-13    Initial Implementation            EPPE
*/

import { Link } from 'react-router-dom'
import { ladder } from '../data/site'
import { servicePages, servicePath } from '../data/servicePages'

// The pages follow the ladder order, so card and page share a position. The open page is marked, the other is linked.
export default function PriceCards({ current }) {
  return <ul className="cards cards--2">
    {servicePages.map((page, position) => {
      const step = ladder[position]
      const here = page.slug === current
      return <li className={here ? 'card card--current' : 'card'} key={page.slug}>
        <div>
          <h3>{step.title}</h3>
          <p className="price">{step.price}</p>
          <p className="card__meta">{step.when}</p>
          <p>{step.body}</p>
          {here
            ? <p><span className="topic-chip">You are here</span></p>
            : <Link className="arrow-link" to={servicePath(page.slug)}>See the {page.name} page</Link>}
        </div>
      </li>
    })}
  </ul>
}
