/*
Program name : CertificateList.jsx
Description  : List every certificate by subject with a PDF link.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

import { certificates, certificateGroups } from '../data/certificates'
import { assetUrl } from '../utils/assetUrl'

// Each subject folds so the page stays short until a reader wants the list.
export default function CertificateList() {
  return <div className="certs">
    {certificateGroups.map(group => <details key={group.slug}>
      <summary>{group.title} ({group.count})</summary>
      <ul>
        {certificates.filter(certificate => certificate.group === group.slug).map(certificate => <li key={certificate.slug}>
          <a href={assetUrl(certificate.pdf)}>{certificate.title}</a>
          <span>{certificate.issuer}</span>
          {certificate.verifyUrl ? <a href={certificate.verifyUrl}>Verify<span className="sr-only"> {certificate.title}</span></a> : null}
        </li>)}
      </ul>
    </details>)}
  </div>
}
