/*
Program name : ReportVisuals.jsx
Description  : Draw before and after charts, checks and snippets.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

import Icon from './Icon'

// Lighthouse mobile readings; each chart has its own scale and unit.
const charts = [
  { title: 'Performance score', hint: 'Higher is better', before: [71, '71'], after: [81, '81'], verdict: '10 points better' },
  { title: 'Largest paint', hint: 'Lower is better', before: [5.3, '5.3 s'], after: [3.1, '3.1 s'], verdict: '2.2 s faster' },
  { title: 'Page weight', hint: 'Lower is better', before: [1067, '1,067 KB'], after: [691, '691 KB'], verdict: '376 KB lighter' },
  { title: 'Blocking time', hint: 'Lower is better', before: [333, '333 ms'], after: [472, '472 ms'], verdict: '139 ms worse', worse: true },
]

// One bar with its name and value written beside it, never colour alone.
function Bar({ name, value, label, max }) {
  return <div className={'bar bar--' + name.toLowerCase()}>
    <span className="bar__name">{name}</span>
    <span className="bar__track" aria-hidden="true"><span style={{ width: (value / max) * 100 + '%' }} /></span>
    <span className="bar__value">{label}</span>
  </div>
}

// Four small before and after comparisons.
export function ReadingCharts() {
  return <ul className="charts">
    {charts.map(({ title, hint, before, after, verdict, worse }) => {
      const max = Math.max(before[0], after[0])
      return <li key={title}>
        <h3>{title}</h3>
        <small>{hint}</small>
        <Bar name="Before" value={before[0]} label={before[1]} max={max} />
        <Bar name="After" value={after[0]} label={after[1]} max={max} />
        <p className={worse ? 'verdict verdict--worse' : 'verdict'}><span aria-hidden="true">{worse ? '▲' : '✓'}</span> {verdict}</p>
      </li>
    })}
  </ul>
}

// Each check shows what was there and what is there now.
export function Checks({ rows }) {
  return <ul className="checks">
    {rows.map(([name, before, after]) => <li key={name}>
      <h3>{name}</h3>
      <p className="checks__before"><span>Before</span>{before}</p>
      <p className="checks__after"><span>After</span>{after}</p>
    </li>)}
  </ul>
}

// How the home page title would read in a search result.
export function Snippets() {
  const items = [
    ['Before', 'Corporate Website', 'No meta description was written for this page.'],
    ['After', 'Web design and SEO | Website Services', 'A unique description, plus Organization structured data.'],
  ]
  return <div className="snippets">
    {items.map(([when, title, text]) => <figure key={when}>
      <div className="snippet">
        <Icon name="search" plain />
        <small>evanexanes.github.io/corporate-website</small>
        <strong>{title}</strong>
        <span>{text}</span>
      </div>
      <figcaption>{when}</figcaption>
    </figure>)}
  </div>
}
