/*
Program name : SampleFixPage.jsx
Description  : Show one Website Fix with its readings and pictures.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Add the section list              EPPE
2026-12-10    Remove the questions block        EPPE
2026-12-10    Restore the full approved report  EPPE
2026-12-10    Show the report as pictures too   EPPE
2026-12-12    Open pictures at full size        EPPE
*/

import Block from '../components/Block'
import Faq from '../components/Faq'
import FinalCta from '../components/FinalCta'
import Contents from '../components/Contents'
import Icon from '../components/Icon'
import { ReadingCharts, Checks, Snippets } from '../components/ReportVisuals'
import { sampleReport, reportLinks } from '../data/sampleReport'
import { faqs } from '../data/faqs'
import { useViewer, ZoomPicture } from '../components/PictureViewer'

// Sections listed beside the page.
const sections = [['summary-title', 'Summary'], ['speed-title', 'Speed'], ['contact-title', 'Phone and contact path'], ['search-title', 'Search basics'], ['next-title', 'What I would fix next'], ['faq-title', 'Questions']]

// One icon per headline change and per speed change, in list order.
const statIcons = ['gauge', 'time', 'phone']
const changeIcons = ['phone', 'stack', 'page', 'cross']

// Every screenshot on the page, in reading order, for the full-size viewer.
const firstShot = ['gallery/samplefix-before-desktop.webp', 'Practice company home page on desktop before the fix', 'Before', 1440, 900]
const reportShots = [
  ['proof/report-before.webp', 'PageSpeed Insights mobile report before the fix, performance 78', 'Before: performance 78', 955, 607],
  ['proof/report-after.webp', 'PageSpeed Insights mobile report after the fix, performance 85', 'After: performance 85', 955, 607],
]
const phoneShots = [
  ['gallery/samplefix-before-phone.webp', 'The practice home page on a phone before the fix, with no enquiry button', 'Before', 780, 1688],
  ['gallery/samplefix-after-phone.webp', 'The same page after the fix, with a Free Consultation button', 'After', 780, 1688],
]
const pictures = [firstShot, ...reportShots, ...phoneShots].map(([src, alt, , width, height]) => ({ src, alt, width, height }))

// A table that scrolls on its own when a phone is too narrow for it.
function Table({ label, head, rows }) {
  return <div className="table-wrap" role="region" aria-label={label} tabIndex={0}>
    <table>
      <caption className="report__caption">{label}</caption>
      <thead><tr>{head.map(cell => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
      <tbody>{rows.map(row => <tr key={row[0]}>{row.map((cell, column) => column === 0 ? <th key={head[column]} scope="row">{cell}</th> : <td key={head[column]}>{cell}</td>)}</tr>)}</tbody>
    </table>
  </div>
}

// Two screenshots with a caption each.
function Pair({ className, items, onOpen }) {
  return <div className={className}>
    {items.map(([src, alt, caption, width, height], index) => <figure key={src}>
      <ZoomPicture onOpen={() => onOpen(index)} src={src} alt={alt} width={width} height={height} loading="lazy" />
      <figcaption>{caption}</figcaption>
    </figure>)}
  </div>
}

// The report: what was tested, what moved, what did not and what is next.
export default function SampleFixPage() {
  const { hero, summary, speed, contact, search, next } = sampleReport
  const { open, viewer } = useViewer(pictures)
  return <>
    <Block>
      <div className="split">
        <div className="stack">
          <p className="kicker">{hero.kicker}</p>
          <h1>{hero.title}</h1>
          <p className="lead">{hero.intro}</p>
          <ul className="report__links">{reportLinks.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
        </div>
        <div className="stack">
          <ZoomPicture onOpen={() => open(0)} className="shot" src={firstShot[0]} alt={firstShot[1]} width={firstShot[3]} height={firstShot[4]} />
          <dl className="report__facts">{hero.facts.map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}</dl>
        </div>
      </div>
    </Block>

    <div className="with-contents">
      <Contents items={sections} />
      <div className="with-contents__body">
        <Block white labelledBy="summary-title"><div className="stack">
          <h2 id="summary-title">{summary.title}</h2>
          <p>{summary.body}</p>
          <ul className="report__stats">{summary.stats.map(([label, value, note], position) => <li key={label}><Icon name={statIcons[position]} /><span>{label}</span><strong>{value}</strong><small>{note}</small></li>)}</ul>
        </div></Block>

        <Block labelledBy="speed-title"><div className="stack">
          <h2 id="speed-title">{speed.title}</h2>
          <p>{speed.body}</p>
          <ReadingCharts />
          <ul className="report__changes">{speed.changes.map(([title, text], position) => <li key={title}><Icon name={changeIcons[position]} /><h3>{title}</h3><p>{text}</p></li>)}</ul>
          <div className="report__warning"><h3>{speed.notImproved[0]}</h3><p>{speed.notImproved[1]}</p></div>
          <Pair className="reports" items={reportShots} onOpen={index => open(index + 1)} />
          <details className="report__more">
            <summary>See every phone and desktop reading</summary>
            <Table label="Phone readings" head={['Reading', 'Before', 'After']} rows={speed.phone} />
            <Table label="Desktop readings" head={['Reading', 'Before', 'After']} rows={speed.desktop} />
          </details>
        </div></Block>

        <Block white labelledBy="contact-title"><div className="stack">
          <h2 id="contact-title">{contact.title}</h2>
          <p>{contact.body}</p>
          <Pair className="proof-pair" items={phoneShots} onOpen={index => open(index + 1 + reportShots.length)} />
          <Checks rows={contact.rows} />
          <p className="note">{contact.note}</p>
        </div></Block>

        <Block labelledBy="search-title"><div className="stack">
          <h2 id="search-title">{search.title}</h2>
          <p>{search.body}</p>
          <Snippets />
          <Checks rows={search.facts} />
          <details className="report__more">
            <summary>See all seven page titles</summary>
            <Table label="Page titles" head={['Page', 'Before', 'After']} rows={search.titles} />
          </details>
        </div></Block>

        <Block white labelledBy="next-title"><div className="stack">
          <h2 id="next-title">{next.title}</h2>
          <p>{next.outside}</p>
          <p>{next.body}</p>
          <ol className="timeline">{next.items.map(([order, item, why]) => <li key={order}><h3 className="report__next">{item}</h3><p>{why}</p></li>)}</ol>
          <p className="report__warning">{next.excluded}</p>
        </div></Block>

        <Block><Faq items={faqs['/sample-fix']} title="Questions about this Sample Fix" /></Block>
      </div>
    </div>
    <FinalCta />
    {viewer}
  </>
}
