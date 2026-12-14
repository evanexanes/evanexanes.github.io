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
2026-12-14    Style with Tailwind utilities     EPPE
*/

import { assetUrl } from '../utils/assetUrl'
import { studyForProject } from '../data/caseStudies'

// Keep optional images and destinations out of the card when absent.
// A `story` prop switches to the story layout used on Home.
// A `priority` prop loads the picture at once, for the first card on a page.
const ProjectCard = ({ slug, story, priority = false, title, label, year, status, summary, tech, links, image, children }) => {
  let size = image ? { aspectRatio: image.width + ' / ' + image.height } : { maxWidth: '100%' }
  if (story && image) size = { aspectRatio: '16 / 9' }
  const picture = image && <div style={size}><img className={'w-full object-cover object-top ' + (story ? 'aspect-video' : 'aspect-[8/5]')} src={assetUrl(image.src)} alt={image.alt} width={image.width} height={image.height} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} /></div>

  // Story layout: topic, outcome headline, short story, tags, year, one action.
  if (story) {
    return <article className="project-card flex min-w-0 flex-col overflow-hidden rounded-[8px] border border-solid border-line bg-surface">
      {picture}
      <div className="flex flex-1 flex-col items-start gap-3 p-4 md:p-6">
        <p className="m-0 flex flex-wrap gap-x-4 gap-y-0 text-[0.9375rem] font-semibold"><span>{story.topic}</span><span className="font-normal text-muted">{label}</span></p>
        <h3 className="m-0 text-balance font-body text-[1.25rem] font-semibold leading-[1.35]" id={'story-' + slug}>{story.headline}</h3>
        <p className="m-0">{story.text}</p>
        <ul className="m-0 flex list-none flex-wrap gap-2 p-0">{story.tags.map(tag => <li key={tag} className="rounded-full border border-solid border-line bg-surface px-3.5 py-1 text-[0.875rem] font-semibold">{tag}</li>)}</ul>
        <small className="font-normal text-muted">Built in {year}</small>
        <div className="mt-auto">{children}</div>
      </div>
    </article>
  }

  // Standard layout: type of work, name, summary, tags, start date, then the links.
  const study = studyForProject(slug)
  const tags = study?.skills ?? tech
  return <article className="project-card flex min-w-0 flex-col overflow-hidden rounded-[8px] border border-solid border-line bg-surface" style={image ? undefined : size}>
    {picture}
    <div className="flex flex-1 flex-col items-start gap-3 p-4 md:p-6">
      <p className="m-0 text-[0.9375rem] font-semibold">{study?.category ?? label}</p>
      <h3 className="m-0 text-balance font-body text-[1.25rem] font-semibold leading-[1.35]">{title}</h3><p className="m-0">{summary}</p>
      <ul className="m-0 flex list-none flex-wrap gap-2 p-0">{tags.map(tag => <li key={tag} className="rounded-full border border-solid border-line bg-surface px-3.5 py-1 text-[0.875rem] font-semibold">{tag}</li>)}</ul>
      <small className="font-normal text-muted">{study ? 'Started ' + study.opened : year}</small>
      {status === 'completed' ? null : <small className="badge--progress">In progress</small>}
      <div className="actions mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 self-stretch border-0 border-t border-solid border-line pt-3 text-[0.9375rem]">
        {children}
        {links.code || links.live ? <div className="flex gap-2">
          {links.code && <a className="!min-w-[4.5rem] rounded-[var(--radius-control)] border border-solid border-field-border px-3 font-medium !text-ink !no-underline hover:bg-tint" href={links.code}>Code</a>}
          {links.live && <a className="!min-w-[4.5rem] rounded-[var(--radius-control)] border border-solid border-field-border px-3 font-medium !text-ink !no-underline hover:bg-tint" href={links.live}>Live</a>}
        </div> : null}
      </div>
    </div>
  </article>
}
export default ProjectCard
