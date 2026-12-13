/*
Program name : ServicePage.jsx
Description  : Show one service page chosen by its address.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-12

History
Date          Description                       Programmer name
2026-12-12    Initial Implementation            EPPE
2026-12-12    Show the figures band             EPPE
2026-12-13    Add proof, past work and prices   EPPE
2026-12-13    Follow the reference layout       EPPE
2026-12-13    Draw the record and proof links   EPPE
2026-12-13    Lay sub-pages out as documents    EPPE
2026-12-13    Keep the listed question order    EPPE
*/

import { Link, useParams } from 'react-router-dom'
import Block from '../components/Block'
import Faq from '../components/Faq'
import FinalCta from '../components/FinalCta'
import NotFoundPage from './NotFoundPage'
import Report, { Figure, Part, Table } from '../components/Report'
import { useViewer } from '../components/PictureViewer'
import { caseStudyForSlug } from '../data/caseStudies'
import { areaPictures, servicePageForSlug, servicePath, serviceQuestions } from '../data/servicePages'

// The sections that follow the areas on every sub-page.
const closing = [['get-title', 'What you get'], ['how-title', 'How the work runs'], ['terms-title', 'Before you start'], ['work-title', 'Past work'], ['cost-title', 'What it costs'], ['faq-title', 'Questions']]

// The proof under one area: screenshots, or the layout of the record that is handed over.
function AreaProof({ area, start, onOpen }) {
  if (area.pictures) {
    const tall = area.pictures.every(picture => picture.tall)
    return <div className={area.pictures.length > 1 && !area.pictures[0].source ? 'shot-pair' + (tall ? ' shot-pair--phones' : '') : 'shot-stack'}>
      {area.pictures.map((picture, index) => <Figure key={picture.src} picture={picture} onOpen={() => onOpen(start + index)} className={picture.source ? 'shot-figure--source' : picture.height > picture.width && !tall ? 'shot-figure--page' : ''} />)}
    </div>
  }
  if (area.record) {
    const { head, rows, caption } = area.record
    return <figure className="record">
      <div className="table-wrap" role="region" aria-label="Layout of the answer record" tabIndex={0}>
        <table>
          <thead><tr>{head.map(cell => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
          <tbody>{rows.map(row => <tr key={row[0]}>{row.map((cell, column) => <td key={head[column]} data-label={head[column]}>{cell}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  }
  return null
}

// The free check is one row and the paid line being read is the other.
function costRows(current) {
  const paid = current === 'search-and-ai-answers' ? current : 'website-fix'
  return ['free-site-check', paid].map(slug => {
    const page = servicePageForSlug(slug)
    const name = slug === current ? <>{page.name} <span className="this-page">(this page)</span></> : <Link to={servicePath(slug)}>{page.name}</Link>
    return [name, page.card.price, page.card.when]
  })
}

// The whole of one sub-page below its title.
function Sheet({ page }) {
  const pictures = areaPictures(page)
  const { open, viewer } = useViewer(pictures)
  const questions = page.questions.map(question => serviceQuestions.find(item => item.q === question))
  return <>
    <Report sections={[...page.areas.map(area => [area.id, area.label]), ...closing]}>
      {page.areas.map(area => <Part key={area.id} id={area.id} title={area.heading} question={area.question}>
        <p>{area.text}</p>
        <p><strong>You get:</strong> {area.get}</p>
        <AreaProof area={area} start={area.pictures ? pictures.indexOf(area.pictures[0]) : 0} onOpen={open} />
        {area.link ? <Link className="arrow-link" to={area.link[0]}>{area.link[1]}</Link> : null}
      </Part>)}

      <Part id="get-title" title="What you get">
        <ul className="part__list">{page.gets.map(([, line]) => <li key={line}>{line}</li>)}</ul>
      </Part>

      <Part id="how-title" title="How the work runs">
        <ol className="top-three">{page.how.map(([title, line], index) => <li key={title}>
          <span className="rank" aria-hidden="true">{index + 1}</span>
          <p><strong>{title}</strong> <span>{line}</span></p>
        </li>)}</ol>
        <div className="actions"><Link className="button button--primary" to="/contact">Request a free site check</Link></div>
      </Part>

      <Part id="terms-title" title="Before you start">
        <ul className="rows">{page.terms.map(([label, line]) => <li key={label}><strong>{label}.</strong> {line}</li>)}</ul>
      </Part>

      <Part id="work-title" title="Past work in this area">
        <ul className="rows">{page.work.map(caseStudyForSlug).map(study => <li key={study.slug}>
          <Link to={'/work/' + study.slug}>{study.title}</Link>
          <p>{study.summary}</p>
        </li>)}</ul>
      </Part>

      <Part id="cost-title" title="What it costs">
        <Table label="The free check and this step" head={['Step', 'Price', 'When']} rows={costRows(page.slug)} />
      </Part>

      <div className="part"><Faq items={questions} title="Questions" /></div>
    </Report>
    {viewer}
  </>
}

// An unknown address shows the same not-found page as the rest of the site.
export default function ServicePage() {
  const { slug } = useParams()
  const page = servicePageForSlug(slug)
  if (!page) return <div className="wrap section"><NotFoundPage /></div>
  return <>
    <Block>
      <div className="cover">
        <div className="stack">
          <Link className="arrow-link" to="/services">All services</Link>
          <h1>{page.heading}</h1>
          <p className="cover-note">{page.lead}</p>
          <div className="actions">
            <Link className="button button--primary" to="/contact">Request a free site check</Link>
            <Link className="button button--secondary" to="/sample-fix">Read the Sample Fix first</Link>
          </div>
          <p className="note">{page.proofNote}</p>
        </div>
        <dl className="report__facts">{page.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      </div>
    </Block>

    <Sheet key={page.slug} page={page} />
    <FinalCta />
  </>
}
