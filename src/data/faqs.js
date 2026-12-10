/*
Program name : faqs.js
Description  : Hold the questions and answers for every page that has them.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

import { jobLine } from './facts'

// Answers come only from facts shown elsewhere on this site.
export const faqs = {
  '/': [
    { q: 'Are you a student or working?', a: 'Both. I study BSIT at Asia Pacific College (class of 2029) and work evenings as ' + jobLine.charAt(0).toLowerCase() + jobLine.slice(1) + '.' },
    { q: 'What do you build with?', a: 'At work: WordPress, Elementor, ACF, JetEngine, HTML, CSS and Wix. This site: React, Vite, Tailwind CSS, Sass and CSS Modules.' },
    { q: 'Where can I read your code?', a: 'Every project card links to its code, and my public repositories are listed on GitHub under evanexanes.' },
    { q: 'Did you build the school projects alone?', a: 'MotoPulse and NCTN Bank were two-person projects with a classmate. Each card says so.' },
    { q: 'Which time zone are you in?', a: 'Manila time, UTC+8, with no daylight saving.' },
  ],
  '/work': [
    { q: 'What do the labels mean?', a: 'Practice site means a site I built for a made-up business. Live site is a real site of my own. School project is coursework.' },
    { q: 'Which projects did you build with someone else?', a: 'MotoPulse and NCTN Bank were each built with a classmate.' },
    { q: 'Why is there no client work here?', a: 'Client work stays private unless the client agrees in writing.' },
  ],
  '/about': [
    { q: 'How do you fit work and school?', a: 'I study BSIT at Asia Pacific College and do the web support work in the evenings, Manila time.' },
    { q: 'Can I verify the certificates?', a: 'Each one opens as a PDF. Some also link to the issuer\'s own verification page.' },
    { q: 'What are you still learning?', a: 'Python, Java and SQL.' },
  ],
  '/gallery': [
    { q: 'Are these real projects?', a: 'They are my own sites and school projects, not client work.' },
    { q: 'Why do some pages show sample text?', a: 'The practice sites are for made-up businesses, so their text and products are samples.' },
    { q: 'What are the Sample Fix pictures?', a: 'Before and after screenshots and speed reports of one practice company site, taken on 4 December 2026.' },
  ],
  '/guestbook': [
    { q: 'Where does my message go?', a: 'Nowhere. The page shows it back to you, then clears the form.' },
    { q: 'Why a guestbook that keeps nothing?', a: 'It is a working React demo of a form with validation that collects nobody\'s data.' },
    { q: 'How do I reach you for real?', a: 'Use the email or LinkedIn link on the Contact page.' },
  ],
  '/contact': [
    { q: 'What is the best way to reach you?', a: 'Email for a job or project conversation, LinkedIn for a quick hello, GitHub for reading code.' },
    { q: 'Which time zone are you in?', a: 'Manila time, UTC+8, with no daylight saving.' },
    { q: 'Do you fix business websites?', a: 'Yes. The Work with me section on the Home page explains the steps, starting with a free site check.' },
  ],
  '/credits': [
    { q: 'Did AI help build this site?', a: 'Yes. The section about chat assistants on this page says how.' },
    { q: 'Where is the source code?', a: 'On GitHub, in the repository linked on this page.' },
    { q: 'Whose screenshots are on this site?', a: 'They show my own sites and school projects.' },
  ],
}
