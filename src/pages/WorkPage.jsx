/*
Program name : WorkPage.jsx
Description  : Show project evidence by category, with filters.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Add project filters and cards     EPPE
2026-12-10    Add Sample Fix and questions      EPPE
2026-12-10    Remove the questions block        EPPE
2026-12-12    Link three case studies           EPPE
2026-12-12    Prioritise the first picture      EPPE
2026-12-12    Link every project study          EPPE
2026-12-12    Group work by category            EPPE
2026-12-12    Keep the heading order            EPPE
*/

import { Link } from 'react-router-dom'
import ProjectCard from '../components/ProjectCard'
import { caseStudyPath } from '../data/caseStudies'
import SampleFixCard from '../components/SampleFixCard'
import FinalCta from '../components/FinalCta'

// The sections and their order match the filter buttons.
const categories = { school: 'School projects', 'own-site': 'Sites of my own' }
// Cards shown before the rest fold away: one lead and two beside each other.
const shownCount = 3
const plural = count => count === 1 ? 'project' : 'projects'

// Offer one pressed control per category and announce the visible total.
export default function WorkPage({ projects, totalCount, filter, onFilterChange, isPending, listStyle, onOpenProject }) {
  // Featured projects lead their category; the others keep their order.
  const groups = Object.entries(categories)
    .map(([kind, label]) => ({ kind, label, items: projects.filter(project => project.kind === kind).sort((a, b) => Number(b.featured) - Number(a.featured)) }))
    .filter(group => group.items.length > 0)
  const card = (project, priority) => <ProjectCard key={project.slug} {...project} priority={priority}>
    {caseStudyPath(project.slug)
      ? <Link className="button button--secondary" to={caseStudyPath(project.slug)}>Read the case study</Link>
      : <button type="button" onClick={() => onOpenProject(project.slug)}>Details</button>}
  </ProjectCard>
  return <><section className="page-stack">
    <h1>Work you can check</h1>
    <p className="lead">School projects and sites of my own, with links to the code.</p>
    <div className="filters" aria-label="Project categories" role="group">
      {Object.entries({ all: 'All', ...categories }).map(([value, label]) =>
        <button type="button" key={value} aria-pressed={filter === value} onClick={() => onFilterChange(value)}>{label}</button>)}
    </div>
    <h2 className="sr-only">Measured example</h2>
    <SampleFixCard />
    <p role="status">Showing {projects.length} of {totalCount} projects</p>
    {projects.length === 0 ? <p>No projects in this category yet.</p> : null}
    <div className="work-groups" style={listStyle} aria-busy={isPending}>
      {groups.map(({ kind, label, items }, groupIndex) => <section key={kind} className="work-group" aria-labelledby={'work-' + kind}>
        <div className="work-group__head">
          <h2 id={'work-' + kind}>{label}</h2>
          <p>{items.length} {plural(items.length)}</p>
        </div>
        <div className="project-grid project-grid--lead">
          {items.slice(0, shownCount).map((project, index) => card(project, groupIndex === 0 && index === 0))}
        </div>
        {items.length > shownCount ? <details className="work-more">
          <summary>{items.length - shownCount} more {plural(items.length - shownCount)}</summary>
          <div className="project-grid">{items.slice(shownCount).map(project => card(project, false))}</div>
        </details> : null}
      </section>)}
    </div>
  </section>
    <FinalCta />
  </>
}
