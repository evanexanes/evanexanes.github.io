/*
Program name : faqs.js
Description  : Hold the questions and answers for every page that has them.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Add the offer questions           EPPE
*/

// Answers come only from facts shown elsewhere on this site.
export const faqs = {
  '/services': [
    { q: "What counts towards the 10 pages?", a: "Up to 10 standard pages on WordPress, Wix or a template builder. I confirm your page count during the free check, before any scope is agreed." },
    { q: "What if my site needs a rebuild instead?", a: "If the free check shows a Fix will not make your site fast and steady, I say so in my reply and send a separate written quote." },
    { q: "Can you promise top rankings or more enquiries?", a: "No. The work removes speed, layout, search-basics and contact-path faults. Rankings and enquiries depend on your market and on Google." },
    { q: "What happens if something breaks after going live?", a: "If something that worked on your backup stops working within 14 days because of the Fix, I restore it and repair it within 3 working days at no charge." },
  ],
  '/sample-fix': [
    { q: "Is this a client site?", a: "No. It is a practice company site I built for a made-up business." },
    { q: "Did every reading improve?", a: "No. In Lighthouse, blocking time rose and the accessibility score stayed the same." },
    { q: "Can I check the change myself?", a: "Yes. The commit with the changes is public on GitHub." },
  ],
  '/blog': [
    { q: "Where do the figures in these notes come from?", a: "From my own practice sites and portfolio builds." },
    { q: "Do you test advice on a client site?", a: "No. Repairs run on a working copy backed by a full backup." },
    { q: "Can you check my website for these problems?", a: "Yes. Send the address through the contact form and I reply within 2 working days." },
  ],
  '/': [
    { q: "Can you promise more enquiries or a top Google ranking?", a: "No. The Fix removes what stops visitors from enquiring: slow loading, broken phone layouts, weak search basics and a missing way to get in touch. Rankings and enquiry numbers depend on your market and on Google, so I promise neither." },
    { q: "Will my site break while you work on it?", a: "Nothing is edited on your live site. I take a full backup on day 1, test every change on a separate working copy, and put it live only after you approve it." },
    { q: "What does it cost, and what if the work is not finished?", a: "The Website Fix is USD 600 for up to 10 pages, with no retainer: USD 300 when we agree the written scope and USD 300 at handover. If something in the scope is not done by the agreed day, you keep what was done and do not pay the second half." },
    { q: "How much of my time does this take?", a: "About 1 to 2 hours across the 14 days, which is an estimate: sharing access, reading the day-7 note, checking the copy and going through the final readings." },
    { q: "Are you a student or working?", a: "Both. I study BSIT at Asia Pacific College (class of 2029) and work evenings in junior web and digital support." },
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
    { q: "What happens after I send my website address?", a: "I check speed, phone layout and search basics myself and email the readings within 2 working days, with whether the Fix fits." },
    { q: "Do I owe anything for the site check?", a: "No. The check is free and carries no obligation." },
    { q: "What if the form does not send?", a: "Your text stays in the boxes, and you can email me at exanesevan@gmail.com instead." },
    { q: "Which time zone are you in?", a: "Manila time, UTC+8, with no daylight saving." },
  ],
  '/credits': [
    { q: 'Did AI help build this site?', a: 'Yes. The section about chat assistants on this page says how.' },
    { q: 'Where is the source code?', a: 'On GitHub, in the repository linked on this page.' },
    { q: 'Whose screenshots are on this site?', a: 'They show my own sites and school projects.' },
  ],
}
