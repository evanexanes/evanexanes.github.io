/*
Program name : AboutPage.jsx
Description  : About: belief, facts table, story, skills, badge and repos.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Add page sections                 EPPE
*/

import { Link } from 'react-router-dom'
import FigureStrip from '../components/FigureStrip'
import SkillList from '../components/SkillList'
import LegacyBadge from '../components/LegacyBadge'
import RepoList from '../components/RepoList'
import FinalCta from '../components/FinalCta'
import { skills } from '../data/skills'
import { jobLine } from '../data/facts'

// Rows for the at-a-glance table.
const glance = [
  ['Course', 'BSIT, Asia Pacific College, class of 2029'],
  ['Senior high', 'Monlimar Development Academy, ICT track'],
  ['Work', jobLine],
  ['Time zone', 'Manila, UTC+8'],
]

// A belief first, then the facts and the story behind it.
export default function AboutPage() {
  return <>
    <section className="page-stack">
      <p className="eyebrow">About</p>
      <h1>I back up first, measure, and write it down.</h1>
      <p className="lead">I'm Evan Exanes, a web developer and SEO specialist in Metro Manila. I work this way so anyone can see what changed and undo it.</p>
    </section>

    <FigureStrip />

    <section className="band" aria-labelledby="glance-title">
      <h2 id="glance-title">At a glance</h2>
      <div className="table-wrap" role="region" aria-labelledby="glance-title" tabIndex={0}>
        <table>
          <tbody>
            {glance.map(([label, value]) => <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}
          </tbody>
        </table>
      </div>
      <LegacyBadge />
    </section>

    <section className="band" aria-labelledby="story-title">
      <h2 id="story-title">Where I work and how I learned</h2>
      <div className="chapters">
        <article>
          <h3>Evening web support</h3>
          <p>{jobLine}. I work mostly in WordPress, Elementor and Wix, and I check every change on a copy before it touches a live page.</p>
        </article>
        <article>
          <h3>Study in Manila</h3>
          <p>I study Bachelor of Science in Information Technology at Asia Pacific College, graduating in 2029, after Senior High School on the ICT track at Monlimar Development Academy.</p>
        </article>
        <article>
          <h3>First code before websites</h3>
          <p>I learned data structures through MotoPulse, a two-person first-year project. Its get_tasks_by_priority function orders overdue motorcycle maintenance with Python's heapq priority queue.</p>
          <p><a href="https://github.com/evanexanes/motopulse">Read the MotoPulse code</a></p>
        </article>
      </div>
    </section>

    <section className="band" aria-labelledby="skills-title">
      <h2 id="skills-title">Tools I use</h2>
      <SkillList groups={skills} />
    </section>

    <section className="band" aria-labelledby="repos-title">
      <h2 id="repos-title">Public repositories</h2>
      <p>The list comes live from GitHub, so it is always current. <Link to="/work">See the projects with screenshots</Link>.</p>
      <RepoList />
    </section>

    <FinalCta />
  </>
}
