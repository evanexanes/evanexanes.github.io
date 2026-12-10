/*
Program name : ProjectCard.jsx
Description  : Show a project, its technology and its public evidence.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Drop the repeated project label   EPPE
*/

import { assetUrl } from '../utils/assetUrl'

// Keep optional images and destinations out of the card when absent.
const ProjectCard = ({ title, course, label, year, status, summary, tech, links, image, children }) => {
  let statusLabel = 'In progress'
  if (status === 'completed') statusLabel = 'Completed'
  const badgeClass = status === 'completed' ? 'badge--completed' : 'badge--progress'
  const size = image ? { aspectRatio: image.width + ' / ' + image.height } : { maxWidth: '100%' }
  return <article className="project-card" style={image ? undefined : size}>
    {image && <div style={size}><img src={assetUrl(image.src)} alt={image.alt} width={image.width} height={image.height} loading="lazy" /></div>}
    <div className="project-body">
      <small>{label}{course === label ? '' : ' · ' + course} · {year}</small>
      <h3>{title}</h3><p>{summary}</p>
      <ul className="tech-list">{tech.map(tag => <li key={tag}>{tag}</li>)}</ul>
      <small className={badgeClass}>{statusLabel}</small>
      <div className="actions">{children}{links.code && <a href={links.code}>Code</a>}{links.live && <a href={links.live}>Live</a>}</div>
    </div>
  </article>
}
export default ProjectCard
