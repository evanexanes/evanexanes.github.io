/*
Program name : Report.jsx
Description  : Lay a page out as one document with its sections listed.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-13

History
Date          Description                       Programmer name
2026-12-13    Initial Implementation            EPPE
*/

import Contents from './Contents'
import Icon from './Icon'
import { ZoomPicture } from './PictureViewer'

// The section list beside one white sheet. Long lists sit in two columns on a phone.
export default function Report({ sections, children }) {
  return <div className={'with-contents' + (sections.length > 8 ? ' with-contents--long' : '')}>
    <Contents items={sections} />
    <div className="with-contents__body">
      <div className="paper">{children}</div>
    </div>
  </div>
}

// One part of the document: its heading, the question it answers and the evidence.
export function Part({ id, icon, title, question, children }) {
  return <section className="part" aria-labelledby={id}>
    {icon ? <Icon name={icon} /> : null}
    <h2 id={id}>{title}</h2>
    {question ? <p className="part__question">{question}</p> : null}
    {children}
  </section>
}

// One screenshot with its caption; it opens full size.
export function Figure({ picture, onOpen, className = '' }) {
  const { src, alt, caption, width, height } = picture
  return <figure className={('shot-figure ' + className).trim()}>
    <ZoomPicture onOpen={onOpen} src={src} alt={alt} width={width} height={height} loading="lazy" />
    <figcaption>{caption}</figcaption>
  </figure>
}

// A table with its name above it; phones stack each row into labelled lines.
export function Table({ label, head, rows, className = '' }) {
  return <div className={('table-wrap ' + className).trim()} role="region" aria-label={label} tabIndex={0}>
    <table>
      <caption className="report__caption">{label}</caption>
      <thead><tr>{head.map(cell => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
      <tbody>{rows.map((cells, index) => <tr key={index}>{cells.map((cell, column) => column === 0 ? <th key={head[column]} scope="row">{cell}</th> : <td key={head[column]} data-label={head[column]}>{cell}</td>)}</tr>)}</tbody>
    </table>
  </div>
}
