/*
Program name : SkillList.jsx
Description  : List tool groups as headed chip lists.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Link tools to project code        EPPE
*/

import { projects } from '../data/projects'

// A tool links to code only when a project's own list names it.
function Skill({ name }) {
  const used = projects.find(project => project.tech.includes(name))
  return used ? <a href={used.links.code} title={'Used in ' + used.title}>{name}</a> : name
}

// One heading and one list per skill group.
export default function SkillList({ groups }) {
  return <div className="skills">
    {groups.map(({ group, items }) =>
      <div key={group} className="skills__group">
        <h3>{group}</h3>
        <ul className="chips">{items.map(item => <li key={item}><Skill name={item} /></li>)}</ul>
      </div>)}
  </div>
}
