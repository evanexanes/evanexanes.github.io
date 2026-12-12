/*
Program name : CaseStudyPage.jsx
Description  : Show one case study chosen by its address.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-12

History
Date          Description                       Programmer name
2026-12-12    Initial Implementation            EPPE
2026-12-12    Put headings in the article       EPPE
2026-12-12    Show three related studies        EPPE
2026-12-12    Open pictures at full size        EPPE
*/

import { Link, useParams } from 'react-router-dom'
import Block from '../components/Block'
import Contents from '../components/Contents'
import FinalCta from '../components/FinalCta'
import NotFoundPage from './NotFoundPage'
import { useViewer, ZoomPicture } from '../components/PictureViewer'
import { caseStudyForSlug, relatedStudies } from '../data/caseStudies'
import { assetUrl } from '../utils/assetUrl'

// Cards for three other studies, shown under a case study.
function RelatedCards({ current }) {
  return <ul className="cards cards--3">
    {relatedStudies(current).map(study => <li className="card" key={study.slug}>
      <img src={assetUrl(study.hero.src)} alt={study.hero.alt} width={study.hero.width} height={study.hero.height} loading="lazy" />
      <div>
        <p className="card__meta"><span className="topic-chip">{study.category}</span><span>{study.skills.join(', ')}</span></p>
        <h3>{study.title}</h3>
        <p>{study.summary}</p>
        <Link className="arrow-link" to={'/work/' + study.slug}>Read the case study</Link>
      </div>
    </li>)}
  </ul>
}

// An unknown address shows the same not-found page as the rest of the site.
export default function CaseStudyPage() {
  const { slug } = useParams()
  const study = caseStudyForSlug(slug)
  // The viewer steps through the top picture, then the project files.
  const { open, viewer } = useViewer(study ? [study.hero, ...study.gallery] : [])
  if (!study) return <div className="wrap section"><NotFoundPage /></div>
  const { diagnosis } = study
  const contents = [['summary', 'In summary'], ['problem', 'The problem'], ...(diagnosis ? [['diagnosis', diagnosis.heading]] : []), ['did', 'What I did'], ['after', 'What came after'], ['files', 'From the project files']]
  return <>
    <Block>
      <div className="wrap case-head">
        <div className="stack">
          <Link className="arrow-link" to="/work">All work</Link>
          <p className="kicker">Case study: {study.category}</p>
          <h1>{study.title}</h1>
          <ul className="chips" aria-label="Skills used">{study.skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
          <div className="actions">
            {study.links.live ? <a className="button button--primary" href={study.links.live}>Open the live site</a> : null}
            {study.links.code ? <a className="button button--secondary" href={study.links.code}>Read the code</a> : null}
          </div>
        </div>
        <dl className="facts">
          <div><dt>Category</dt><dd>{study.category}</dd></div>
          <div><dt>Opened</dt><dd>{study.opened}</dd></div>
          <div><dt>My role</dt><dd>{study.role}</dd></div>
          <div><dt>Kind of work</dt><dd>{study.kind}</dd></div>
          <div><dt>Tools</dt><dd>{study.tools.join(', ')}</dd></div>
        </dl>
        <figure className="frame">
          {study.address ? <div className="frame__bar"><span className="frame__dots" aria-hidden="true" /><span className="frame__address">{study.address}</span></div> : null}
          <ZoomPicture onOpen={() => open(0)} src={study.hero.src} alt={study.hero.alt} width={study.hero.width} height={study.hero.height} fetchPriority="high" />
        </figure>
      </div>
    </Block>
    <div className="with-contents">
      <Contents items={contents} />
      <div className="with-contents__body">
        <Block white>
          <div className="wrap">
            <article className="article case-body">
              <div><h2 id="summary">In summary</h2><p>{study.summary}</p></div>
              <div><h2 id="problem">The problem</h2><p>{study.problem}</p></div>
              {diagnosis ? <div><h2 id="diagnosis">{diagnosis.heading}</h2><p>{diagnosis.text}</p>{diagnosis.link ? <Link className="arrow-link" to={diagnosis.link.to}>{diagnosis.link.label}</Link> : null}</div> : null}
              <div><h2 id="did">What I did</h2><ol className="dated">{study.steps.map(([when, what]) => <li key={when}><strong>{when}</strong><span>{what}</span></li>)}</ol></div>
              <div>
                <h2 id="after">What came after</h2>
                <ul className="results">{study.results.map(([label, value]) => <li key={label}><strong>{label}</strong><span>{value}</span></li>)}</ul>
                <p className="source">{study.source}</p>
              </div>
            </article>
          </div>
        </Block>
        <Block>
          <section className="wrap stack" aria-labelledby="files">
            <h2 id="files">From the project files</h2>
            <div className="gallery">
              {study.gallery.map((item, index) => <figure key={item.src}>
                <ZoomPicture onOpen={() => open(index + 1)} src={item.src} alt={item.alt} width={item.width} height={item.height} loading="lazy" />
                <figcaption>{item.caption}</figcaption>
              </figure>)}
            </div>
          </section>
        </Block>
      </div>
    </div>
    <Block white>
      <section className="wrap stack" aria-labelledby="related-work-title">
        <h2 id="related-work-title">Related work</h2>
        <RelatedCards current={study.slug} />
      </section>
    </Block>
    <FinalCta />
    {viewer}
  </>
}
