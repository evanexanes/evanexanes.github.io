/*
Program name : PrivacyPage.jsx
Description  : Say in plain text what is sent and what is stored.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Describe the site check form      EPPE
2026-12-10    Mention the cookie settings       EPPE
2026-12-10    Rebuild the notice, answer first  EPPE
2026-12-10    Make the notice plain text only   EPPE
2026-12-11    Remove gallery and guestbook      EPPE
2026-12-12    Use typographic apostrophes       EPPE
*/

// A plain notice: headings and paragraphs only.
export default function PrivacyPage() {
  return <article className="legal">
    <h1>Privacy notice</h1>
    <p>Last updated 10 December 2026. This notice covers this site’s own pages, not the practice builds it links to, which are separate sites.</p>

    <h2>No tracking</h2>
    <p>This site has no analytics, no advertising trackers and no cookies.</p>

    <h2>Hosting</h2>
    <p>This site is served by Vercel or GitHub Pages, depending on the address you use. The host receives the technical details every browser sends when it loads a page, such as your IP address, and handles them under its own terms: the <a href="https://vercel.com/legal/privacy-policy">Vercel privacy policy</a> or the <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub privacy statement</a>. Fonts and pictures are served from the site itself.</p>

    <h2>The site check form</h2>
    <p>When you submit the form on the Contact page, Web3Forms, the service that delivers the form, receives your name, email address, website address and optional note and emails them to me. I use them to run your free site check and reply within 2 working days, and for nothing else. Web3Forms handles that submission under its own <a href="https://web3forms.com/privacy">privacy policy</a>.</p>

    <h2>Repository list</h2>
    <p>The list of my public repositories is requested from GitHub only when you press its button.</p>

    <h2>What your browser keeps</h2>
    <p>If you switch between the light and dark theme, your choice is saved only in your own browser, so the site remembers it next time. It is never sent anywhere. To stop this, open Cookie settings at the bottom of the page and untick the box. The saved theme is then removed and only that answer is kept.</p>

    <h2>Deleting your details</h2>
    <p>To ask me to delete a message you sent, or your email address, write to <a href="mailto:exanesevan@gmail.com">exanesevan@gmail.com</a>.</p>
  </article>
}
