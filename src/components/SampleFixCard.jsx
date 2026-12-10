/*
Program name : SampleFixCard.jsx
Description  : Show the measured Sample Fix and its full readings.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Link the in-app sample page       EPPE
*/

import { useState } from 'react'
import Modal from './Modal'
import { sampleFix } from '../data/offer'
import { Link } from 'react-router-dom'
import { assetUrl } from '../utils/assetUrl'

// The card gives the headline reading; the dialog adds what did not improve.
export default function SampleFixCard() {
  const [open, setOpen] = useState(false)
  return <div className="sample-fix">
    <p className="eyebrow">{sampleFix.meta}</p>
    <h3>{sampleFix.title}</h3>
    <p className="sample-fix__reading">{sampleFix.before} before, {sampleFix.after} after</p>
    <p>Mobile performance score, {sampleFix.tool}.</p>
    <div className="actions"><button type="button" onClick={() => setOpen(true)}>Read the Sample Fix</button></div>
    <Modal isOpen={open} onClose={() => setOpen(false)} title={sampleFix.title}>
      <div className="details">
        <p>Run on my own practice company site for a made-up business, not a client. {sampleFix.meta}.</p>
        <div className="table-wrap" role="region" aria-label="Sample Fix readings" tabIndex={0}>
          <table>
            <caption className="sr-only">Mobile readings before and after, {sampleFix.tool}</caption>
            <thead><tr><th scope="col">Reading</th><th scope="col">Before</th><th scope="col">After</th></tr></thead>
            <tbody>{sampleFix.rows.map(([name, before, after]) => <tr key={name}><th scope="row">{name}</th><td>{before}</td><td>{after}</td></tr>)}</tbody>
          </table>
        </div>
        <p>Two readings did not improve: blocking time rose, and accessibility stayed the same.</p>
        <div className="compare">
          {sampleFix.pictures.map(picture => <figure key={picture.src}>
            <img src={assetUrl(picture.src)} alt={picture.alt} width={picture.width} height={picture.height} loading="lazy" />
            <figcaption>{picture.caption}</figcaption>
          </figure>)}
        </div>
        <div className="actions">
          <Link to="/sample-fix">Read the full report</Link>
          <a href={sampleFix.commit}>See the commit with the changes</a>
        </div>
      </div>
    </Modal>
  </div>
}
