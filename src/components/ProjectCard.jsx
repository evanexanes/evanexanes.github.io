/*
Program name : ProjectCard.jsx
Description  : Show a project, its technology and its public evidence.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Drop the repeated project label   EPPE
2026-12-11    Add the story card layout         EPPE
2026-12-12    Prioritise the first picture      EPPE
*/

import { assetUrl } from '../utils/assetUrl'

// Keep optional images and destinations out of the card when absent.
// A `story` prop switches to the story layout used on Home.
// A `priority` prop loads the picture at once, for the first card on a page.
const ProjectCard = ({ slug, story, priority = false, title, course, label, year, status, summary, tech, links, image, children }) => {
  let statusLabel = 'In progress'
  if (status === 'completed') statusLabel = 'Completed'
  const badgeClass = status === 'completed' ? 'badge--completed' : 'badge--progress'
  let size = image ? { aspectRatio: image.width + ' / ' + image.height } : { maxWidth: '100%' }
  if (story && image) size = { aspectRatio: '16 / 9' }
  const picture = image && <div style={size}><img src={assetUrl(image.src)} alt={image.alt} width={image.width} height={image.height} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} /></div>

  // Story layout: topic, outcome headline, short story, tags, year, one action.
  if (story) {
    return <article className="project-card project-card--story">
      {picture}
      <div className="project-body">
        <p className="story-meta"><span>{story.topic}</span><span className="story-meta__kind">{label}</span></p>
        <h3 id={'story-' + slug}>{story.headline}</h3>
        <p>{story.text}</p>
        <ul className="story-tags">{story.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
        <small className="story-year">Built in {year}</small>
        <div className="story-action">{children}</div>
      </div>
    </article>
  }

  return <article className="project-card" style={image ? undefined : size}>
    {picture}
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
