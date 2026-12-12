/*
Program name : FigureStrip.jsx
Description  : Show three counted figures, each with what it means.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Allow numbers and labels only     EPPE
2026-12-11    Show Home figures as links        EPPE
2026-12-12    Figures are a labelled group      EPPE
*/

import { Link } from 'react-router-dom'
import { figures } from '../data/facts'

// Each figure links to the page that backs it up; linked makes the figure the link.
export default function FigureStrip({ plain = false, linked = false }) {
  return <div className={linked ? 'figures figures--linked' : 'figures'} role="group" aria-label="Figures">
    <ul className="figures__list">
      {figures.map(figure =>
        <li key={figure.label} className="figures__item">
          {linked
            ? <Link to={figure.to}>
              <p className="figures__value">{figure.value}</p>
              <p className="figures__label">{figure.line}</p>
            </Link>
            : <>
              <p className="figures__value">{figure.value}</p>
              <p className="figures__label">{figure.label}</p>
              {plain ? null : <p className="figures__meaning">{figure.meaning} <Link to={figure.to}>See it</Link></p>}
            </>}
        </li>)}
    </ul>
  </div>
}
