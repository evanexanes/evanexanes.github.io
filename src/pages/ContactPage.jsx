/*
Program name : ContactPage.jsx
Description  : Request a free site check, with direct links and FAQ.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Add page sections                 EPPE
2026-12-10    Add copy button and questions     EPPE
2026-12-10    Add the site check form           EPPE
2026-12-10    Remove the questions block        EPPE
2026-12-10    Answer questions before sending   EPPE
*/

import { useState } from 'react'
import ContactLinks from '../components/ContactLinks'
import CheckForm from '../components/CheckForm'
import Block from '../components/Block'
import Faq from '../components/Faq'
import { faqs } from '../data/faqs'
import { links } from '../data/links'

// The page is the action, so it ends without a closing band.
export default function ContactPage() {
  const [copied, setCopied] = useState('')
  const email = links.find(link => link.label === 'Email').value

  // The clipboard can be blocked, so say which way it went.
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied('Email address copied.')
    } catch {
      setCopied('Copy did not work. Select the address above instead.')
    }
  }

  return <>
    <Block>
      <div className="split">
        <div className="stack">
          <p className="kicker">Free site check</p>
          <h1>Request a free site check</h1>
          <p className="lead">I read only what any visitor can see, so there are no logins to share. I email your readings within 2 working days.</p>
          <ol className="timeline">
            <li><h2 className="price">Inspect live pages</h2><p>Mobile PageSpeed Insights, layout and search basics.</p></li>
            <li><h2 className="price">Written readings</h2><p>The measured numbers by email, within 2 working days.</p></li>
            <li><h2 className="price">Plain recommendation</h2><p>Whether the Fix fits, a rebuild fits, or nothing needs doing.</p></li>
          </ol>
        </div>
        <CheckForm />
      </div>
    </Block>
    <Block white labelledBy="direct-title">
      <div className="split">
        <div className="stack">
          <h2 id="direct-title">Direct email and working hours</h2>
          <p>Monday to Friday, 07:00 to 09:00 and 16:00 to 19:00 Manila time, UTC+8.</p>
          <div className="actions"><button type="button" onClick={copyEmail}>Copy email address</button></div>
          <p role="status">{copied}</p>
        </div>
        <ContactLinks items={links} />
      </div>
    </Block>
    <Block white><Faq items={faqs['/contact']} title="Before you send" /></Block>
  </>
}
