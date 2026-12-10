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
*/

import { projects } from '../data/projects'

// A tool shows proof only when a project's own list names it.
function Tool({ name }) {
  const used = projects.find(project => project.tech.includes(name))
  return <li>
    <strong>{name}</strong>
    {used ? <a href={used.links.code}>Used in {used.title}</a> : null}
  </li>
}

// One row per group: what it is for on the left, the tools on the right.
export default function SkillList({ groups }) {
  return <div className="toolkit">
    {groups.map(({ group, note, items }) =>
      <div key={group} className="toolkit__row">
        <div>
          <h3>{group}</h3>
          <p>{note}</p>
        </div>
        <ul className="toolkit__tiles">{items.map(item => <Tool key={item} name={item} />)}</ul>
      </div>)}
  </div>
}
