/*
Program name : WorkPage.jsx
Description  : Show project evidence and category filters.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Add project filters and cards     EPPE
2026-12-10    Add Sample Fix and questions      EPPE
*/

import ProjectCard from '../components/ProjectCard'
import SampleFixCard from '../components/SampleFixCard'
import Faq from '../components/Faq'
import FinalCta from '../components/FinalCta'
import { faqs } from '../data/faqs'

// Offer one pressed control per category and announce the visible total.
export default function WorkPage({ projects, totalCount, filter, onFilterChange, isPending, listStyle, onOpenProject }) {
  return <><section className="page-stack">
    <h1>Work you can check</h1>
    <p className="lead">School projects and sites of my own, with links to the code.</p>
    <div className="filters" aria-label="Project categories" role="group">
      {Object.entries({ all: 'All', school: 'School projects', 'own-site': 'Sites of my own' }).map(([value, label]) =>
        <button type="button" key={value} aria-pressed={filter === value} onClick={() => onFilterChange(value)}>{label}</button>)}
    </div>
    <h2 className="sr-only">Projects</h2>
    <SampleFixCard />
    <p role="status">Showing {projects.length} of {totalCount} projects</p>
    {projects.length === 0 ? <p>No projects in this category yet.</p> : null}
    <div className="project-grid" style={listStyle} aria-busy={isPending}>
      {projects.map(project => <ProjectCard key={project.slug} {...project}>
        <button type="button" onClick={() => onOpenProject(project.slug)}>Details</button>
      </ProjectCard>)}
    </div>
  </section>
    <Faq items={faqs['/work']} />
    <FinalCta />
  </>
}
