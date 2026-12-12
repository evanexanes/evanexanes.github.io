/*
Program name : ServicePage.jsx
Description  : Show one service page chosen by its address.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-12

History
Date          Description                       Programmer name
2026-12-12    Initial Implementation            EPPE
2026-12-12    Show the figures band             EPPE
*/

import { Link, useParams } from 'react-router-dom'
import Block from '../components/Block'
import Contents from '../components/Contents'
import Faq from '../components/Faq'
import FigureStrip from '../components/FigureStrip'
import FinalCta from '../components/FinalCta'
import NotFoundPage from './NotFoundPage'
import { servicePageForSlug } from '../data/servicePages'
import { faqs } from '../data/faqs'

// One section of the page body: a list, dated rows or a paragraph, then optional links.
function Section({ section }) {
  return <div>
    <h2 id={section.id}>{section.heading}</h2>
    {section.text ? <p>{section.text}</p> : null}
    {section.items ? <ul className="ticks">{section.items.map(item => <li key={item}>{item}</li>)}</ul> : null}
    {section.rows ? <ul className="rows">{section.rows.map(([label, text]) => <li key={label}><strong>{label}.</strong> {text}</li>)}</ul> : null}
    {section.links ? <div className="actions">{section.links.map(([to, label]) => <Link key={to} className="arrow-link" to={to}>{label}</Link>)}</div> : null}
  </div>
}

// An unknown address shows the same not-found page as the rest of the site.
export default function ServicePage() {
  const { slug } = useParams()
  const page = servicePageForSlug(slug)
  if (!page) return <div className="wrap section"><NotFoundPage /></div>
  const contents = page.sections.map(section => [section.id, section.heading])
  const questions = faqs['/services'].filter(item => page.questions.includes(item.q))
  return <>
    <Block>
      <div className="split">
        <div className="stack">
          <Link className="arrow-link" to="/services">All services</Link>
          <p className="kicker">{page.kicker}</p>
          <h1>{page.heading}</h1>
          <p className="lead">{page.lead}</p>
          <div className="actions">
            <Link className="button button--primary" to="/contact">Request a free site check</Link>
            <Link className="button button--secondary" to="/sample-fix">Read the Sample Fix first</Link>
          </div>
        </div>
        <dl className="facts">
          {page.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
      </div>
      <FigureStrip />
    </Block>
    <div className="with-contents">
      <Contents items={contents} />
      <div className="with-contents__body">
        <Block white>
          <article className="article case-body">
            {page.sections.map(section => <Section key={section.id} section={section} />)}
          </article>
        </Block>
        <Block><Faq items={questions} title="Questions about this step" /></Block>
      </div>
    </div>
    <FinalCta />
  </>
}
