/*
Program name : SampleFixPage.jsx
Description  : Show one Website Fix as a single report.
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
2026-12-13    Add findings, marks and ranking   EPPE
2026-12-13    Draw the report as pictures       EPPE
2026-12-13    Rebuild as one plain report       EPPE
2026-12-13    Share the report parts            EPPE
*/

import { Link } from 'react-router-dom'
import Block from '../components/Block'
import FinalCta from '../components/FinalCta'
import Report, { Figure, Part, Table } from '../components/Report'
import { sampleReport, reportLinks } from '../data/sampleReport'
import { ladder } from '../data/site'
import { useViewer, ZoomPicture } from '../components/PictureViewer'

// Sections listed beside the report.
const sections = [['summary-title', 'Summary'], ['speed-title', 'Speed'], ['contact-title', 'Phone and contact path'], ['search-title', 'Search basics'], ['next-title', 'What I would fix next'], ['offer-title', 'One offer']]

// Every screenshot in the report, in reading order, for the full-size viewer: file, description, caption, size.
const reportShots = [
  ['proof/report-before.webp', 'PageSpeed Insights mobile report before the fix, performance 78', 'PageSpeed Insights before the fix: performance 78', 955, 607],
  ['proof/report-after.webp', 'PageSpeed Insights mobile report after the fix, performance 85', 'PageSpeed Insights after the fix: performance 85', 955, 607],
]
const phoneShots = [
  ['gallery/samplefix-before-phone.webp', 'The practice home page on a phone before the fix, with no enquiry button', 'Before', 780, 1688],
  ['gallery/samplefix-after-phone.webp', 'The same page after the fix, with a Free Consultation button', 'After', 780, 1688],
]
const sourceShots = [
  ['proof/source-before.webp', 'Page source before the fix: the title reads Corporate Website and there is no description line', 'Home page source before the fix: a generic title and no description', 920, 140],
  ['proof/source-after.webp', 'Page source after the fix: a title naming the services and a meta description line', 'Home page source after the fix (commit a5bade3): a named title and a description', 920, 230],
]
const shots = [...reportShots, ...phoneShots, ...sourceShots]
const pictures = shots.map(([src, alt, , width, height]) => ({ src, alt, width, height }))

// Where each problem sits on the before picture, as a share of its width and height.
const marks = [
  [50, 57, 'No button to enquire anywhere on the first screen.'],
  [83, 11.8, 'The menu button measured 12 by 18 pixels.'],
  [19, 3.6, 'The email in the header was plain text, not a link.'],
]

// The three problems that lead the summary: which finding and which line of the ranking.
const topThree = [[1, 0], [0, 1], [3, 3]]

// The screenshot at one position of the reading order.
const shot = index => {
  const [src, alt, caption, width, height] = shots[index]
  return { src, alt, caption, width, height }
}

// The before screen with a numbered mark on each problem, named underneath.
function Annotated({ index, open }) {
  const [src, alt, , width, height] = shots[index]
  return <figure className="annotated">
    <div className="annotated__screen">
      <ZoomPicture onOpen={() => open(index)} src={src} alt={alt} width={width} height={height} loading="lazy" />
      {marks.map(([left, top], mark) => <span key={mark} className="annotated__mark" style={{ left: left + '%', top: top + '%' }} aria-hidden="true">{mark + 1}</span>)}
    </div>
    <figcaption>Before<ol>{marks.map(([, , text]) => <li key={text}>{text}</li>)}</ol></figcaption>
  </figure>
}

// Each finding is read the same way: what was there, why it matters, the change and the result.
function Findings({ items, first }) {
  return <ol className="findings" start={first}>
    {items.map((item, index) => <li className="finding" key={item.title}>
      <span className="finding__number" aria-hidden="true">{first + index}</span>
      <h3>{item.title}</h3>
      <dl>
        {[['What I saw', item.saw], ['Why it matters', item.why], ['What I changed', item.changed], ['Result', item.result]].map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}
      </dl>
    </li>)}
  </ol>
}

export default function SampleFixPage() {
  const { hero, summary, speed, contact, search, next, findings, ranked } = sampleReport
  const { open, viewer } = useViewer(pictures)
  const fix = ladder[1]
  return <>
    <Block>
      <div className="cover">
        <div className="stack">
          <h1>{hero.title}</h1>
          <p className="cover-note">{hero.intro}</p>
          <ul className="report__links">{reportLinks.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
        </div>
        <dl className="report__facts">{hero.facts.map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}</dl>
      </div>
    </Block>

    <Report sections={sections}>
          <Part id="summary-title" title={summary.title}>
            <p>{summary.body}</p>
            <ol className="top-three">
              {topThree.map(([finding, line], index) => <li key={line}>
                <span className="rank" aria-hidden="true">{index + 1}</span>
                <p><strong>{findings[finding].title}</strong> <span>{ranked[line][1]}. {ranked[line][2]}</span></p>
              </li>)}
            </ol>
          </Part>

          <Part id="speed-title" icon="gauge" title={speed.title} question={speed.question}>
            <p>{speed.body}</p>
            <div className="shot-pair">
              <Figure picture={shot(0)} onOpen={() => open(0)} />
              <Figure picture={shot(1)} onOpen={() => open(1)} />
            </div>
            <Findings items={findings.slice(0, 1)} first={1} />
            <ul className="part__list">{speed.changes.map(([title, text]) => <li key={title}><strong>{title}.</strong> {text}</li>)}</ul>
            <p><strong>{speed.notImproved[0]}.</strong> {speed.notImproved[1]}</p>
            <Table label="Phone readings" head={['Reading', 'Before', 'After']} rows={speed.phone} />
            <Table label="Desktop readings" head={['Reading', 'Before', 'After']} rows={speed.desktop} />
          </Part>

          <Part id="contact-title" icon="phone" title={contact.title} question={contact.question}>
            <p>{contact.body}</p>
            <div className="before-after">
              <Annotated index={2} open={open} />
              <Figure picture={shot(3)} onOpen={() => open(3)} />
            </div>
            <Findings items={findings.slice(1, 3)} first={2} />
            <Table label="Phone and contact checks" head={['Check', 'Before', 'After']} rows={contact.rows} />
            <p className="note">{contact.note}</p>
          </Part>

          <Part id="search-title" icon="search" title={search.title} question={search.question}>
            <p>{search.body}</p>
            <Figure picture={shot(4)} onOpen={() => open(4)} className="shot-figure--source" />
            <Figure picture={shot(5)} onOpen={() => open(5)} className="shot-figure--source" />
            <Findings items={findings.slice(3)} first={4} />
            <Table label="Search checks" head={['Check', 'Before', 'After']} rows={search.facts} />
            <Table label="Page titles, before and after" head={['Page', 'Before', 'After']} rows={search.titles} />
          </Part>

          <Part id="next-title" title={next.title}>
            <p>{next.body}</p>
            <Table className="ranked" label="Problems ranked, with what happened to each" head={['Rank', 'Problem', 'Status', 'Note']}
              rows={ranked.map(([problem, status, note], index) => [<span className="rank">{index + 1}</span>, problem, status, note])} />
            <p>{next.outside}</p>
            <p className="note">{next.excluded}</p>
          </Part>

          <Part id="offer-title" title="One offer">
            <p>The free site check reads your own pages the same way. If it finds faults like these, the Website Fix is {fix.price}: {fix.body.charAt(0).toLowerCase() + fix.body.slice(1)} {fix.when}</p>
            <p>This practice copy is a static export, so it shows file weight, fonts, layout, search tags and contact links. On your live WordPress, Wix or template site I also back up the full site and test plugins on a separate working copy.</p>
            <Link className="arrow-link" to="/services/website-fix">What the Website Fix covers</Link>
          </Part>
    </Report>
    <FinalCta />
    {viewer}
  </>
}
