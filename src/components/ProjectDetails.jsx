/*
Program name : ProjectDetails.jsx
Description  : Show one project's picture, summary, tools and links.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Link the long case study          EPPE
*/

import { assetUrl } from '../utils/assetUrl'
import { liveUrl } from '../data/liveSite'

// Lead with what the project does, then the evidence a reader can open.
export default function ProjectDetails({ project }) {
  const { caseStudy, headline, summary, label, course, year, tech, links, image } = project
  return <div className="details">
    {image ? <img src={assetUrl(image.src)} alt={image.alt} width={image.width} height={image.height} /> : null}
    <p className="eyebrow">{label}{course === label ? '' : ' · ' + course} · {year}</p>
    {headline ? <p className="details__headline">{headline}</p> : null}
    <p>{summary}</p>
    <h3>Built with</h3>
    <ul className="tech-list">{tech.map(tag => <li key={tag}>{tag}</li>)}</ul>
    <div className="actions">
      {links.live ? <a className="button button--primary" href={links.live}>Open the live site</a> : null}
      {links.code ? <a className="button button--secondary" href={links.code}>Read the code</a> : null}
      {caseStudy ? <a className="button button--secondary" href={liveUrl(caseStudy)}>Read the case study</a> : null}
    </div>
  </div>
}
