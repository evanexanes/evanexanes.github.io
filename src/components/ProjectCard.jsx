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
2026-12-13    Group the work by type            EPPE
2026-12-13    Group the card source links       EPPE
*/

import { assetUrl } from '../utils/assetUrl'
import { studyForProject } from '../data/caseStudies'

// Keep optional images and destinations out of the card when absent.
// A `story` prop switches to the story layout used on Home.
// A `priority` prop loads the picture at once, for the first card on a page.
const ProjectCard = ({ slug, story, priority = false, title, label, year, status, summary, tech, links, image, children }) => {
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

  // Standard layout: type of work, name, summary, tags, start date, then the links.
  const study = studyForProject(slug)
  const tags = study?.skills ?? tech
  return <article className="project-card project-card--work" style={image ? undefined : size}>
    {picture}
    <div className="project-body">
      <p className="work-card__type">{study?.category ?? label}</p>
      <h3>{title}</h3><p>{summary}</p>
      <ul className="story-tags">{tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
      <small className="story-year">{study ? 'Started ' + study.opened : year}</small>
      {status === 'completed' ? null : <small className="badge--progress">In progress</small>}
      <div className="actions">
        {children}
        {links.code || links.live ? <div className="work-card__sources">
          {links.code && <a href={links.code}>Code</a>}
          {links.live && <a href={links.live}>Live</a>}
        </div> : null}
      </div>
    </div>
  </article>
}
export default ProjectCard
