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
2026-12-10    Feature two verified badges       EPPE
2026-12-10    Add dates and larger cards        EPPE
*/

import { certificates } from '../data/certificates'
import { assetUrl } from '../utils/assetUrl'

// The preview picture sits beside each PDF under the same file name.
const thumb = pdf => pdf.replace(/([^/]+)\.pdf$/, 'thumbs/$1.webp')

// Two badges that anyone can verify on Credly lead the section.
const featured = certificates.filter(certificate => certificate.verifyUrl && certificate.issuer.includes('Credly')).slice(0, 2)
const courses = certificates.filter(certificate => !featured.includes(certificate))

// One certificate: its picture, name, issuer and any verification link.
function Card({ certificate, badge = false }) {
  return <li>
    <a className="certs__picture" href={assetUrl(certificate.pdf)} tabIndex={-1} aria-hidden="true">
      <img src={assetUrl(thumb(certificate.pdf))} alt="" width="560" height="420" loading="lazy" />
    </a>
    <div>
      <a className="certs__title" href={assetUrl(certificate.pdf)}>{certificate.title}</a>
      <small>{certificate.issuer}</small>
      {certificate.date ? <small>{badge ? 'Earned ' : ''}{certificate.date}</small> : null}
      {certificate.verifyUrl ? <a href={certificate.verifyUrl}>{badge ? 'Verify on Credly' : 'Verify'}<span className="sr-only"> {certificate.title}</span></a> : null}
    </div>
  </li>
}

// Verified badges first, then every other course.
export default function CertificateList() {
  return <div className="certs">
    <ul className="certs__featured">{featured.map(certificate => <Card key={certificate.slug} certificate={certificate} badge />)}</ul>
    <h3>Courses completed</h3>
    <ul className="certs__grid">{courses.map(certificate => <Card key={certificate.slug} certificate={certificate} />)}</ul>
  </div>
}
