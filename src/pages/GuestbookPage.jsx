/*
Program name : GuestbookPage.jsx
Description  : Explain the guestbook demo and render its form.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Add the guestbook form            EPPE
*/

import ContactForm from '../components/ContactForm'
import FinalCta from '../components/FinalCta'

// Say what happens to the answers before the first field.
export default function GuestbookPage() {
  return <>
    <section className="page-stack page-stack--narrow">
      <p className="eyebrow">Guestbook</p>
      <h1>Sign the guestbook</h1>
      <p className="lead">This form is a working React demo. Nothing you type is saved or sent.</p>
      <ContactForm />
      <p><a href="https://github.com/evanexanes/evanexanes.github.io/blob/feature/2_EPPE_customize_my_website/src/components/ContactForm.jsx">Read this form's source code on GitHub</a></p>
    </section>
    <FinalCta />
  </>
}
