/*
Program name : SkillList.jsx
Description  : List tool groups as headed chip lists.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Link tools to project code        EPPE
2026-12-10    Redesign the tools section        EPPE
2026-12-10    Use logo rows in four cards       EPPE
*/

import { projects } from '../data/projects'
import { toolIcons } from '../data/toolIcons'
import Icon from './Icon'

// Tools without a logo use a plain line icon for their kind.
const lineIcons = { ACF: 'stack', JetEngine: 'stack', 'On-page SEO': 'search', 'Technical SEO': 'gauge', Redirects: 'copy', SQL: 'chart' }

// A logo when the tool has one, otherwise the line icon.
function Logo({ name }) {
  if (!toolIcons[name]) return <Icon name={lineIcons[name] ?? 'stack'} plain />
  return <span className="icon icon--plain" aria-hidden="true">
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" focusable="false"><path d={toolIcons[name]} /></svg>
  </span>
}

// One row per tool; the code link appears only when a project names it.
function Tool({ name }) {
  const used = projects.find(project => project.tech.includes(name))
  return <li>
    <Logo name={name} />
    <strong>{name}</strong>
    {used ? <a href={used.links.code} title={'Used in ' + used.title}>Code<span className="sr-only"> from {used.title}, which uses {name}</span></a> : null}
  </li>
}

// One card per group, each a short list of rows.
export default function SkillList({ groups }) {
  return <div className="toolkit">
    {groups.map(({ group, note, items }) =>
      <div key={group} className="toolkit__card">
        <h3>{group}</h3>
        <p>{note}</p>
        <ul>{items.map(item => <Tool key={item} name={item} />)}</ul>
      </div>)}
  </div>
}
