/*
Program name : ContactPage.jsx
Description  : Contact: email, LinkedIn and GitHub, with the time zone.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Add page sections                 EPPE
2026-12-10    Add copy button and questions     EPPE
*/

import { useState } from 'react'
import ContactLinks from '../components/ContactLinks'
import Faq from '../components/Faq'
import { faqs } from '../data/faqs'
import { liveUrl } from '../data/liveSite'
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

  return <><section className="page-stack page-stack--narrow">
    <p className="eyebrow">Contact</p>
    <h1>Contact me</h1>
    <p className="lead">Email is the fastest way to reach me. I work on Manila time, UTC+8, with no daylight saving.</p>
    <ContactLinks items={links} />
    <div className="actions"><button type="button" onClick={copyEmail}>Copy email address</button></div>
    <p role="status">{copied}</p>
    <p>For a fix on a business website, <a href={liveUrl('07-contact.html')}>request a free site check</a>.</p>
  </section>
    <Faq items={faqs['/contact']} />
  </>
}
