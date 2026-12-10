/*
Program name : PrivacyPage.jsx
Description  : Say what is stored and let the visitor clear it.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Describe the site check form      EPPE
2026-12-10    Mention the cookie settings       EPPE
*/

import { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext'

// Plain statements, then the one setting this site can keep.
export default function PrivacyPage() {
  const { theme, saved, clearTheme } = useContext(ThemeContext)
  return <>
    <section className="page-stack page-stack--narrow">
      <p className="eyebrow">Privacy</p>
      <h1>Privacy notice</h1>
      <p className="lead">This site has no analytics, no advertising trackers and no cookies.</p>
      <h2>What is stored</h2>
      <p>Only your light or dark theme choice, saved in your own browser. It is never sent anywhere. If you switch remembering off in Cookie settings, only that answer is kept.</p>
      <h2>What is not collected</h2>
      <p>This site keeps no form data. The guestbook sends nothing.</p>
      <h2>The site check form</h2>
      <p>What you type in the form on the Contact page goes to me by email through <a href="https://web3forms.com/privacy">Web3Forms</a>. I use it only to reply to you.</p>
      <h2>Hosting and other services</h2>
      <p>GitHub Pages and Vercel host this site and keep server logs that include IP addresses. Read the <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub privacy statement</a> and the <a href="https://vercel.com/legal/privacy-policy">Vercel privacy policy</a>.</p>
      <p>The repository list on the About page asks GitHub's API from your browser. Fonts are served from this site.</p>
      <h2>Questions</h2>
      <p>Write to <a href="mailto:exanesevan@gmail.com">exanesevan@gmail.com</a>.</p>
    </section>

    <section className="band" aria-labelledby="saved-title">
      <h2 id="saved-title">Saved settings</h2>
      <p role="status">{saved ? 'Saved theme on this device: ' + theme + '.' : 'No theme is saved on this device.'}</p>
      <div className="actions"><button type="button" onClick={clearTheme} disabled={!saved}>Clear saved theme</button></div>
    </section>
  </>
}
