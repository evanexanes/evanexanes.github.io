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
2026-12-10    Rebuild the notice, answer first  EPPE
*/

import { useContext } from 'react'
import Icon from '../components/Icon'
import { ThemeContext } from '../context/ThemeContext'

// The short answer, one card each.
const summary = [
  ['shield', 'No tracking', 'No analytics, no advertising trackers and no cookies.'],
  ['mail', 'The form comes to me', 'I receive your details only when you send the site check form.'],
  ['phone', 'Your theme stays with you', 'The light or dark choice is saved in your own browser.'],
]

// What leaves your browser, and when.
const flows = [
  ['Opening a page', 'Technical details your browser always sends, such as your IP address', 'The host: Vercel or GitHub Pages'],
  ['Sending the site check form', 'Name, email address, website address and your note', 'Web3Forms, which emails it to me'],
  ['Pressing the repository list button', 'A request for my public repositories', 'GitHub'],
  ['Switching light or dark', 'Nothing', 'Nobody; it stays in your browser'],
  ['Signing the guestbook', 'Nothing', 'Nobody; the page only shows it back'],
]

// A heading on the left and the plain statement on the right.
function Topic({ id, title, children }) {
  return <section className="story" aria-labelledby={id}>
    <div className="wrap story__inner">
      <h2 id={id}>{title}</h2>
      <div className="story__text">{children}</div>
    </div>
  </section>
}

// Answer first, then the table, the detail and the one setting.
export default function PrivacyPage() {
  const { theme, saved, clearTheme } = useContext(ThemeContext)
  return <>
    <section className="block">
      <div className="wrap stack">
        <h1>Privacy notice</h1>
        <p className="lead">This site has no analytics, no advertising trackers and no cookies. I receive something about you only when you send me a message.</p>
        <p className="note">Last updated 10 December 2026. It covers this site's own pages; the practice builds it links to are separate sites.</p>
        <ul className="privacy-summary">
          {summary.map(([icon, title, text]) => <li className="card" key={title}><div><Icon name={icon} /><h2>{title}</h2><p>{text}</p></div></li>)}
        </ul>
      </div>
    </section>

    <section className="block block--white" aria-labelledby="flows-title">
      <div className="wrap stack">
        <h2 id="flows-title">What is sent, and to whom</h2>
        <div className="table-wrap" role="region" aria-labelledby="flows-title" tabIndex={0}>
          <table className="privacy-table">
            <thead><tr><th scope="col">When</th><th scope="col">What is sent</th><th scope="col">Who receives it</th></tr></thead>
            <tbody>{flows.map(([when, what, who]) => <tr key={when}><th scope="row">{when}</th><td>{what}</td><td>{who}</td></tr>)}</tbody>
          </table>
        </div>
      </div>
    </section>

    <div className="stories">
      <Topic id="form-title" title="The site check form">
        <p>What you type goes through Web3Forms to my email. I use it to run your free site check and reply within 2 working days, and for nothing else.</p>
        <p><a href="https://web3forms.com/privacy">Web3Forms privacy policy</a></p>
      </Topic>
      <Topic id="host-title" title="Hosting">
        <p>Vercel and GitHub Pages serve this site and keep their own server logs, which include IP addresses. Fonts and pictures are served from the site itself.</p>
        <p><a href="https://vercel.com/legal/privacy-policy">Vercel privacy policy</a></p>
        <p><a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub privacy statement</a></p>
      </Topic>
      <Topic id="delete-title" title="Asking me to delete something">
        <p>To have a message you sent, or your email address, deleted, write to <a href="mailto:exanesevan@gmail.com">exanesevan@gmail.com</a>.</p>
      </Topic>
    </div>

    <section className="block" aria-labelledby="saved-title">
      <div className="wrap">
        <div className="privacy-setting">
          <div>
            <h2 id="saved-title">Saved settings</h2>
            <p>Your theme choice is the only thing kept. If you switch remembering off in Cookie settings, only that answer is kept.</p>
            <p role="status">{saved ? 'Saved theme on this device: ' + theme + '.' : 'No theme is saved on this device.'}</p>
          </div>
          <button type="button" className="button button--secondary" onClick={clearTheme} disabled={!saved}>Clear saved theme</button>
        </div>
      </div>
    </section>
  </>
}
