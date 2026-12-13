/*
Program name : StudyCards.jsx
Description  : Show case studies as cards that link to each one.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-13

History
Date          Description                       Programmer name
2026-12-13    Initial Implementation            EPPE
*/

import { Link } from 'react-router-dom'
import { assetUrl } from '../utils/assetUrl'

// One card per study: picture, category and skills, title, summary and the link.
export default function StudyCards({ studies, columns = 3 }) {
  return <ul className={'cards cards--' + columns}>
    {studies.map(study => <li className="card" key={study.slug}>
      <img src={assetUrl(study.hero.src)} alt={study.hero.alt} width={study.hero.width} height={study.hero.height} loading="lazy" />
      <div>
        <p className="card__meta"><span className="topic-chip">{study.category}</span><span>{study.skills.join(', ')}</span></p>
        <h3>{study.title}</h3>
        <p>{study.summary}</p>
        <Link className="arrow-link" to={'/work/' + study.slug}>Read the case study</Link>
      </div>
    </li>)}
  </ul>
}
