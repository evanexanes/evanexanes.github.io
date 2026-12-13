/*
Program name : servicePages.js
Description  : Hold the two service pages, built from the published offer.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-12

History
Date          Description                       Programmer name
2026-12-12    Initial Implementation            EPPE
2026-12-13    Add proof pictures and past work  EPPE
*/

import { ladder, schedule, outcomes, audience } from './site.js'
import { faqs } from './faqs.js'
import { sampleFix } from './offer.js'

// Every price, time and promise below is read from the offer data or the questions, so a change there reaches both pages.
const answer = question => faqs['/services'].find(item => item.q === question).a
const sendQuestion = 'What do I need to send for the free check?'
const rebuildQuestion = 'What if my site needs a rebuild instead?'
const rankingsQuestion = 'Can you promise top rankings or more enquiries?'
const paymentQuestion = 'How is the payment split?'
const pagesQuestion = 'What counts towards the 10 pages?'
const breakQuestion = 'What happens if something breaks after going live?'

// A picture for the full-size viewer. A tall one is a phone screenshot, shown cropped.
const shot = (src, width, height, alt, caption, tall = false) => ({ src, width, height, alt, caption, tall })
const speed = sampleFix.pageSpeed
const practiceNote = 'These come from my own practice site for a made-up company, not from client work.'

// The free check, then the Website Fix, in the order of the ladder.
export const servicePages = [
  {
    slug: 'free-site-check',
    name: 'Free site check',
    kicker: 'Services: the first step',
    heading: 'A free check of your live pages, with your readings in 2 working days',
    description: 'What the free site check covers, what I need from you and what you get back within 2 working days, before you pay anything.',
    lead: ladder[0].body,
    facts: [
      ['Price', ladder[0].price],
      ['Reply', ladder[0].when],
      ['What I need', 'Your name, email address and website address'],
      ['Logins', 'None, because I read only what any visitor can see'],
    ],
    sections: [
      { id: 'check-title', heading: 'What I check', items: [
        'Speed: how quickly the main content appears on a phone.',
        'Phone layout: whether pages and buttons work on a small screen.',
        outcomes[2],
      ] },
      { id: 'back-title', heading: 'What you get back', items: [
        'An email with your readings, ' + ladder[0].when.toLowerCase() + '.',
        'A plain answer on whether the Website Fix fits your site.',
        answer(rebuildQuestion),
        'Nothing is owed. The check is free, and you can stop there.',
      ] },
      { id: 'send-title', heading: 'What I need from you', text: answer(sendQuestion) },
      { id: 'limits-title', heading: 'What the check does not do', text: answer(rankingsQuestion) },
      { id: 'reading-title', heading: 'See a real reading', text: 'This is the kind of reading the check gives you, shown on my own practice company site, not on a client.', links: [['/sample-fix', 'Read the Sample Fix'], ['/work/corporate-website', 'Read the case study']] },
    ],
    proof: {
      heading: 'What the readings look like',
      note: practiceNote,
      pictures: [
        shot('gallery/samplefix-before-pagespeed-mobile.webp', 1280, 1000, 'PageSpeed Insights mobile report of the practice company site before the fix', 'PageSpeed Insights before the fix: performance ' + speed.before + ', main content ' + speed.mainBefore + '.'),
        shot('proof/report-page-2.webp', 676, 876, 'Report page with a table of phone readings', 'A report page with the phone readings.'),
      ],
    },
    work: ['corporate-website', 'technical-seo-on-my-portfolio'],
    questions: [sendQuestion, rebuildQuestion, rankingsQuestion],
  },
  {
    slug: 'website-fix',
    name: 'Website Fix',
    kicker: 'Services: the paid step',
    heading: 'The Website Fix: up to 10 pages repaired on a copy first',
    description: 'The USD 600 Website Fix: what is covered, how the 14 days run, how payment is split and what happens if something breaks.',
    lead: ladder[1].body,
    facts: [
      ['Price', ladder[1].price],
      ['Time', '14 days from the day I get access'],
      ['Payment', 'USD 300 at sign-off and USD 300 at handover, with no retainer'],
      ['Scope', 'Up to 10 pages. ' + audience[1].body],
    ],
    sections: [
      { id: 'covers-title', heading: 'What the Website Fix covers', items: outcomes },
      { id: 'days-title', heading: 'How the 14 days run', rows: schedule },
      { id: 'unfinished-title', heading: 'If the work is not finished', text: 'If something in the written scope is not done on the copy by the agreed day, you keep what was done and do not pay the second half.' },
      { id: 'after-title', heading: 'After it goes live', text: answer(breakQuestion) },
      { id: 'who-title', heading: 'Who it is for, and what sits outside it', rows: audience.map(item => [item.title, item.body]) },
      { id: 'proof-title', heading: 'See one Fix measured', text: 'The Sample Fix on my own practice company site: ' + sampleFix.before + ' before, ' + sampleFix.after + ' after on the mobile performance score (' + sampleFix.tool + ').', links: [['/sample-fix', 'Read the Sample Fix'], ['/work/corporate-website', 'Read the case study']] },
    ],
    proof: {
      heading: 'Proof from one Fix',
      note: practiceNote,
      pictures: [
        shot('gallery/samplefix-before-phone.webp', 780, 1688, 'Practice company home page on a phone before the fix', 'Before', true),
        shot('gallery/samplefix-after-phone.webp', 780, 1688, 'The same page after the fix, with a Free Consultation button', 'After', true),
        shot('gallery/samplefix-after-pagespeed-mobile.webp', 1280, 1000, 'PageSpeed Insights mobile report of the practice company site after the fix', 'PageSpeed Insights after the fix: performance ' + speed.after + ', main content ' + speed.mainAfter + '.'),
      ],
    },
    work: ['corporate-website', 'technical-seo-on-my-portfolio', 'ecommerce-website'],
    questions: [paymentQuestion, pagesQuestion, breakQuestion, rankingsQuestion],
  },
]

// Look up one service page by the slug in the address, and build its address.
export const servicePageForSlug = slug => servicePages.find(page => page.slug === slug)
export const servicePath = slug => '/services/' + slug
