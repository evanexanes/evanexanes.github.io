/*
Program name : SampleFixPage.jsx
Description  : Show one Website Fix with its readings and pictures.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Add the section list              EPPE
*/

import Block from '../components/Block'
import Faq from '../components/Faq'
import FinalCta from '../components/FinalCta'
import Contents from '../components/Contents'
import { sampleFix } from '../data/offer'
import { readings } from '../data/site'
import { faqs } from '../data/faqs'
import { assetUrl } from '../utils/assetUrl'

// Sections listed beside the page.
const sections = [['lab-title', 'The laboratory runs'], ['faq-title', 'Questions']]

// Readings first, then the pictures and what did not improve.
export default function SampleFixPage() {
  return <>
    <Block>
      <div className="stack">
        <p className="kicker">{sampleFix.meta}</p>
        <h1>A Website Fix you can read before you request one</h1>
        <p className="lead">Run on my own practice company site for a made-up business, not a client.</p>
        <ul className="readings">
          {readings.map(item => <li key={item.label}><strong>{item.before} → {item.after}</strong><span>{item.label}</span></li>)}
        </ul>
        <p className="note">PageSpeed Insights, one run each; single runs vary.</p>
      </div>
    </Block>
    <div className="with-contents">
      <Contents items={sections} />
      <div className="with-contents__body">
        <Block white labelledBy="lab-title">
          <div className="split">
            <div className="stack">
              <h2 id="lab-title">The laboratory runs</h2>
              <p>{sampleFix.tool}. Two readings did not improve: blocking time rose, and accessibility stayed the same.</p>
              <div className="table-wrap" role="region" aria-labelledby="lab-title" tabIndex={0}>
                <table>
                  <thead><tr><th scope="col">Reading</th><th scope="col">Before</th><th scope="col">After</th></tr></thead>
                  <tbody>{sampleFix.rows.map(([name, before, after]) => <tr key={name}><th scope="row">{name}</th><td>{before}</td><td>{after}</td></tr>)}</tbody>
                </table>
              </div>
              <a className="arrow-link" href={sampleFix.commit}>See the commit with the changes</a>
            </div>
            <div className="compare">
              {sampleFix.pictures.map(picture => <figure key={picture.src}>
                <img src={assetUrl(picture.src)} alt={picture.alt} width={picture.width} height={picture.height} loading="lazy" />
                <figcaption>{picture.caption}</figcaption>
              </figure>)}
            </div>
          </div>
        </Block>
        <Block><Faq items={faqs['/sample-fix']} title="Questions about the sample" /></Block>
      </div>
    </div>
    <FinalCta />
  </>
}
