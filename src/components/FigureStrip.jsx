/*
Program name : FigureStrip.jsx
Description  : Show three counted figures, each with what it means.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Allow numbers and labels only     EPPE
*/

import { Link } from 'react-router-dom'
import { figures } from '../data/facts'

// Each figure links to the page that backs it up.
export default function FigureStrip({ plain = false }) {
  return <section className="figures" aria-label="Figures">
    <ul className="figures__list">
      {figures.map(figure =>
        <li key={figure.label} className="figures__item">
          <p className="figures__value">{figure.value}</p>
          <p className="figures__label">{figure.label}</p>
          {plain ? null : <p className="figures__meaning">{figure.meaning} <Link to={figure.to}>See it</Link></p>}
        </li>)}
    </ul>
  </section>
}
