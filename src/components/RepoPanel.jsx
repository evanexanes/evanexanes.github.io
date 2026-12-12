/*
Program name : RepoPanel.jsx
Description  : Introduce my public code, with picks and the live list.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-12    Use typographic apostrophes       EPPE
*/

import { projects } from '../data/projects'
import { toolIcons } from '../data/toolIcons'
import RepoList from './RepoList'

// The first four projects that publish their code.
const picks = projects.filter(project => project.links.code).slice(0, 4)

// GitHub introduction on the left, real repositories on the right.
export default function RepoPanel() {
  return <section className="repo-panel-band" aria-labelledby="repos-title">
    <div className="wrap">
      <div className="repo-panel">
        <div className="repo-panel__intro">
          <svg viewBox="0 0 24 24" width="40" height="40" fill="currentColor" aria-hidden="true" focusable="false"><path d={toolIcons.GitHub} /></svg>
          <p className="kicker">Evan’s code</p>
          <h2 id="repos-title">Public repositories</h2>
          <p>Read the code behind the work. The latest list comes live from GitHub, so it is always current.</p>
          <a href="https://github.com/evanexanes">Open my GitHub profile</a>
        </div>
        <div className="repo-panel__list">
          <ul className="repo-panel__picks">
            {picks.map(project => <li key={project.slug}>
              <a href={project.links.code}>{project.title}</a>
              <small>{project.tech.slice(0, 3).join(', ')}</small>
            </li>)}
          </ul>
          <RepoList />
        </div>
      </div>
    </div>
  </section>
}
