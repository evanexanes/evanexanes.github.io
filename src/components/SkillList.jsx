/*
Program name : SkillList.jsx
Description  : List tool groups as headed chip lists.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

// One heading and one list per skill group.
export default function SkillList({ groups }) {
  return <div className="skills">
    {groups.map(({ group, items }) =>
      <div key={group} className="skills__group">
        <h3>{group}</h3>
        <ul className="chips">{items.map(item => <li key={item}>{item}</li>)}</ul>
      </div>)}
  </div>
}
