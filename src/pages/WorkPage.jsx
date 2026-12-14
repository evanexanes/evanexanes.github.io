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
2026-12-13    Group the work by type            EPPE
2026-12-13    Jump to the list after a filter   EPPE
2026-12-13    Show the Sample Fix first         EPPE
2026-12-13    Let the closing band run full     EPPE
2026-12-13    Rewrite the Work heading         EPPE
2026-12-14    Style with Tailwind utilities     EPPE
*/

import { useRef } from 'react'
import { Link } from 'react-router-dom'
import ProjectCard from '../components/ProjectCard'
import { caseStudyPath } from '../data/caseStudies'
import SampleFixCard from '../components/SampleFixCard'
import FinalCta from '../components/FinalCta'
import { categories, categoryOf, kinds } from '../utils/filterProjects'

// Every type of work, plus a last group for a project not written up yet.
const labels = [...categories.map(([, label]) => label), 'Other']
const groupId = label => 'work-' + label.toLowerCase().replaceAll(' ', '-')

export default function WorkPage({ projects, totalCount, filter, onFilterChange, isPending, listStyle, onOpenProject }) {
  const groups = labels
    .map(label => ({ label, items: projects.filter(project => categoryOf(project) === label).sort((a, b) => Number(b.featured) - Number(a.featured)) }))
    .filter(group => group.items.length > 0)
  // The school and own-site buttons show only while a Home link has that filter on.
  const buttons = [['all', 'All'], ...categories, ...(Object.hasOwn(kinds, filter) ? [[filter, kinds[filter]]] : [])]
  // A press filters the list and takes the reader down to it, as the arrow says.
  const listTop = useRef(null)
  const choose = value => {
    onFilterChange(value)
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    listTop.current?.scrollIntoView?.({ behavior: still ? 'auto' : 'smooth', block: 'start' })
  }
  return <><section className="wrap section page-stack gap-8">
    <div className="work-hero">
      <p className="kicker">Work by Evan Exanes</p>
      <h1 className="hook-title">Each reading here can be rerun in free Google tools.</h1>
      <p className="lead">School projects, sites of my own and the note system I work from. Code is linked where it is public.</p>
      <p className="work-hero__label">Filter by type of work</p>
      <div className="filters filters--links" aria-label="Project categories" role="group">
        {buttons.map(([value, label]) =>
          <button type="button" key={value} aria-pressed={filter === value} onClick={() => choose(value)}>{label}</button>)}
      </div>
    </div>
    {/* The measured example comes first, ahead of the project list. */}
    <h2 className="sr-only">Measured example</h2>
    <SampleFixCard />
    <p ref={listTop} role="status" className="m-0 scroll-mt-[calc(var(--header-h)_+_1rem)] text-[0.9375rem] text-muted">Showing {projects.length} of {totalCount} projects</p>
    {projects.length === 0 ? <p>No projects in this category yet.</p> : null}
    <div className="grid gap-12" style={listStyle} aria-busy={isPending}>
      {groups.map(({ label, items }, groupIndex) => <section key={label} className="grid gap-4" aria-labelledby={groupId(label)}>
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-0 border-b border-solid border-line">
          <h2 className="mx-0 mb-2 mt-0" id={groupId(label)}>{label}</h2>
          <p className="mx-0 mb-2 mt-0 tabular-nums text-muted">Entries: {items.length}</p>
        </div>
        <div className="project-grid grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((project, index) => <ProjectCard key={project.slug} {...project} priority={groupIndex === 0 && index === 0}>
            {caseStudyPath(project.slug)
              ? <Link className="arrow-link !no-underline hover:!underline" to={caseStudyPath(project.slug)}>Read the case study</Link>
              : <button type="button" onClick={() => onOpenProject(project.slug)}>Details</button>}
          </ProjectCard>)}
        </div>
      </section>)}
    </div>
  </section>
    <FinalCta />
  </>
}
