/*
Program name : GuestbookPage.jsx
Description  : Explain the guestbook demo and render its form.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Add the guestbook form            EPPE
2026-12-10    Add thank-you and questions       EPPE
*/

import { useState } from 'react'
import { Link } from 'react-router-dom'
import ContactForm from '../components/ContactForm'
import Faq from '../components/Faq'
import { faqs } from '../data/faqs'
import { liveUrl } from '../data/liveSite'
import { sourceRepo } from '../data/links'
import FinalCta from '../components/FinalCta'

// Pick the most useful next step for the visitor who signed.
function nextLinks(role) {
  if (role === 'Recruiter or hiring manager') return <><Link to="/work">See my work</Link><Link to="/contact">Contact me</Link></>
  if (role === 'Developer or tech peer' || role === 'Student or instructor') return <a href={sourceRepo}>View the code on GitHub</a>
  if (role === 'Small business owner') return <a href={liveUrl('07-contact.html')}>Request a free site check</a>
  return <Link to="/">Back to Home</Link>
}

// Say what happens to the answers before the first field.
export default function GuestbookPage() {
  const [signedAs, setSignedAs] = useState('')
  return <>
    <section className="page-stack page-stack--narrow">
      <p className="eyebrow">Guestbook</p>
      <h1>Sign the guestbook</h1>
      <p className="lead">This form is a working React demo. Nothing you type is saved or sent.</p>
      <ContactForm onSigned={setSignedAs} />
      <div role="status">{signedAs ? <div className="thanks"><p>Thanks for signing. Nothing was saved or sent.</p><div className="actions">{nextLinks(signedAs)}</div></div> : null}</div>
      <p><a href="https://github.com/evanexanes/evanexanes.github.io/blob/feature/2_EPPE_customize_my_website/src/components/ContactForm.jsx">Read this form's source code on GitHub</a></p>
    </section>
    <Faq items={faqs['/guestbook']} />
    <FinalCta />
  </>
}
