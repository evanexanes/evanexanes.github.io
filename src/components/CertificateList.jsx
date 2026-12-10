/*
Program name : CertificateList.jsx
Description  : List every certificate by subject with a PDF link.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Show each certificate as a card   EPPE
2026-12-10    Show all certificates at first    EPPE
*/

import { useState } from 'react'
import { certificates, certificateGroups } from '../data/certificates'
import { assetUrl } from '../utils/assetUrl'

// The preview picture sits beside each PDF under the same file name.
const thumb = pdf => pdf.replace(/([^/]+)\.pdf$/, 'thumbs/$1.webp')

// Three per subject at first, so the page stays short until asked.
export default function CertificateList() {
  const [showAll, setShowAll] = useState(true)
  return <div className="certs">
    {certificateGroups.map(group => <section key={group.slug} aria-labelledby={group.slug}>
      <h3 id={group.slug}>{group.title} ({group.count})</h3>
      <ul className="certs__grid">
        {certificates.filter(certificate => certificate.group === group.slug).map((certificate, position) => <li key={certificate.slug} hidden={!showAll && position > 2}>
          <a className="certs__picture" href={assetUrl(certificate.pdf)} tabIndex={-1} aria-hidden="true">
            <img src={assetUrl(thumb(certificate.pdf))} alt="" width="560" height="420" loading="lazy" />
          </a>
          <a className="certs__title" href={assetUrl(certificate.pdf)}>{certificate.title}</a>
          <small>{certificate.issuer}</small>
          {certificate.verifyUrl ? <a href={certificate.verifyUrl}>Verify<span className="sr-only"> {certificate.title}</span></a> : null}
        </li>)}
      </ul>
    </section>)}
    <button type="button" className="button button--secondary" aria-expanded={showAll} onClick={() => setShowAll(!showAll)}>
      {showAll ? 'Show fewer certificates' : 'Show all ' + certificates.length + ' certificates'}
    </button>
  </div>
}
