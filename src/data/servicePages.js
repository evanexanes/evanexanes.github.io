/*
Program name : servicePages.js
Description  : Hold the two service pages, built from the published offer.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-12

History
Date          Description                       Programmer name
2026-12-12    Initial Implementation            EPPE
2026-12-13    Add proof pictures and past work  EPPE
2026-12-13    Add the search line and rows      EPPE
2026-12-13    Plainer note on answer records    EPPE
2026-12-13    Give each search area a visual    EPPE
2026-12-13    Ask a question in each area       EPPE
2026-12-13    Take seven questions per page     EPPE
*/

import { ladder, schedule, outcomes, audience } from './site.js'
import { faqs } from './faqs.js'
import { sampleFix } from './offer.js'

// Every price, time and promise for the Fix and the check is read from the offer data or the questions, so a change there reaches both pages.
export const serviceQuestions = [...new Set(Object.values(faqs).flat())]
const answer = question => serviceQuestions.find(item => item.q === question).a
const sendQuestion = 'What do I need to send for the free check?'
const rebuildQuestion = 'What if my site needs a rebuild instead?'
const breakQuestion = 'What happens if something breaks after going live?'
// Each service page lists the questions filed under its address in faqs.js.
const questionsFor = slug => faqs['/services/' + slug].map(item => item.q)

// A picture for the full-size viewer. A tall one is a phone screenshot, shown cropped.
const shot = (src, width, height, alt, caption, tall = false) => ({ src, width, height, alt, caption, tall })
const speed = sampleFix.pageSpeed
const practiceNote = 'These come from my own practice site for a made-up company, not from client work.'

// The free check and the Website Fix in ladder order, then the search line, which is quoted rather than priced.
// A crop of page source keeps a narrow column so its text stays readable.
const source = (...picture) => ({ ...shot(...picture), source: true })

// The practice site’s title and description lines, before the Fix and after it.
const titleShots = [
  source('proof/source-before.webp', 920, 140, 'Practice site page source before the fix: a generic title and no description line', 'Before: the title reads Corporate Website and there is no description.'),
  source('proof/source-after.webp', 920, 230, 'Practice site page source after the fix: a title naming the services and a description line', 'After: a title that names the services, and a description.'),
]

export const servicePages = [
  {
    slug: 'free-site-check',
    name: ladder[0].title,
    heading: 'A free check of your live pages, with your readings in 2 working days',
    description: 'What the free site check covers, what I need from you and what you get back within 2 working days, before you pay anything.',
    lead: ladder[0].body,
    card: { price: ladder[0].price, when: ladder[0].when, body: ladder[0].body },
    facts: [
      ['Price', ladder[0].price],
      ['Reply', ladder[0].when],
      ['What I need', 'Your name, email address and website address'],
      ['Logins', 'None, because I read only what any visitor can see'],
    ],
    areas: [
      { id: 'speed-title', label: 'Speed', question: 'How long does a phone visitor wait?', heading: 'Speed on a phone', text: 'I measure how long a visitor on a phone waits for the main content, in Google’s PageSpeed Insights. It is a public tool, so you can run the same test on your own page.', get: 'your phone readings, with the test date and the tool named.',
        pictures: [shot('gallery/samplefix-before-pagespeed-mobile.webp', 1280, 1000, 'PageSpeed Insights mobile report of the practice company site before the fix', 'PageSpeed Insights before the fix: performance ' + speed.before + ', main content ' + speed.mainBefore + '.')] },
      { id: 'phone-title', label: 'Phone layout', question: 'Can a visitor on a phone get in touch?', heading: 'Phone layout and the way to enquire', text: 'I open your pages at phone width and look for what a visitor meets first: whether there is a button to enquire, whether the menu can be tapped and whether anything runs off the screen.', get: 'the places where a phone visitor gets stuck, named page by page.',
        pictures: [shot('gallery/samplefix-before-phone.webp', 780, 1688, 'Practice company home page on a phone before the fix, with no enquiry button', 'The practice site before its fix: no way to enquire on the first screen.', true)] },
      { id: 'search-title', label: 'Search basics', question: 'What can a search engine read?', heading: 'What search engines can read', text: 'I check that each page has its own title and description, that a sitemap exists and that nothing important is blocked from being listed.', get: 'the pages that lack a title, a description or a sitemap entry.',
        pictures: [shot('proof/report-page-2.webp', 676, 876, 'Report page listing phone readings, the enquiry button, menu size and page descriptions before and after', 'A page of the written report on the practice site.')] },
    ],
    gets: [
      ['gauge', 'A phone speed reading from a public Google tool.'],
      ['phone', 'A look at your pages at phone width.'],
      ['mail', 'Your readings by email, within 2 working days.'],
      ['search', 'A check of titles, descriptions and the sitemap.'],
      ['focus', 'Where the enquiry button is, or that there is none.'],
      ['page', 'A plain answer on whether the Website Fix fits.'],
      ['stack', 'Word on a rebuild, if a Fix will not do.'],
      ['shield', 'No logins shared and nothing to pay.'],
    ],
    how: [
      ['You send your address', answer(sendQuestion)],
      ['I read your pages', 'Speed, phone layout and search basics, using only what any visitor can see.'],
      ['You get the readings', ladder[0].when + ', by email.'],
      ['You decide', 'Nothing is owed. The check is free, and you can stop there.'],
    ],
    terms: [
      ['If a Fix will not do', answer(rebuildQuestion)],
      ['Rankings', 'The check promises no ranking and no number of enquiries. Those depend on your market and on Google.'],
      ['A real reading', 'The Sample Fix shows the kind of reading the check gives, on my own practice company site.'],
    ],
    proofNote: practiceNote,
    work: ['corporate-website', 'technical-seo-on-my-portfolio'],
    questions: questionsFor('free-site-check'),
  },
  {
    slug: 'website-fix',
    name: ladder[1].title,
    heading: 'The Website Fix: up to 10 pages repaired on a copy first',
    description: 'The USD 600 Website Fix: what is covered, how the 14 days run, how payment is split and what happens if something breaks.',
    lead: ladder[1].body,
    card: { price: ladder[1].price, when: ladder[1].when, body: ladder[1].body },
    facts: [
      ['Price', ladder[1].price],
      ['Time', '14 days from the day I get access'],
      ['Payment', 'USD 300 at sign-off and USD 300 at handover, with no retainer'],
      ['Scope', 'Up to 10 pages. ' + audience[1].body],
    ],
    areas: [
      { id: 'speed-title', label: 'Speed', question: 'How much faster does the page get?', heading: 'Faster on a phone', text: 'Large pictures, unused scripts and extra font files are the usual weight. On my practice site the Fix moved the mobile performance score from ' + sampleFix.before + ' before to ' + sampleFix.after + ' after (' + sampleFix.tool + ').', get: 'before and after readings in free tools you can run yourself.',
        link: ['/sample-fix', 'Read the Sample Fix'],
        pictures: [shot('gallery/samplefix-after-pagespeed-mobile.webp', 1280, 1000, 'PageSpeed Insights mobile report of the practice company site after the fix', 'PageSpeed Insights after the fix: performance ' + speed.after + ', main content ' + speed.mainAfter + '.')] },
      { id: 'phone-title', label: 'Enquiry', question: 'Is there a button a visitor can use?', heading: 'A clear way to enquire', text: 'On the practice site the only enquiry button sat far down the page and linked nowhere. The Fix put a working button on the first phone screen and made the menu large enough to tap.', get: 'phone layouts and buttons a visitor can use.',
        pictures: [
          shot('gallery/samplefix-before-phone.webp', 780, 1688, 'Practice company home page on a phone before the fix', 'Before', true),
          shot('gallery/samplefix-after-phone.webp', 780, 1688, 'The same page after the fix, with a Free Consultation button', 'After', true),
        ] },
      { id: 'search-title', label: 'Search basics', question: 'Can each page be described?', heading: 'Search basics in place', text: 'Each page gets its own title and description, the site gets a sitemap and structured data names the business. On the practice site, pages with a description went from 0 of 7 to 7 of 7.', get: 'pages that search engines can read and describe.',
        link: ['/work/corporate-website', 'Read the case study'],
        pictures: titleShots },
    ],
    gets: [
      ['gauge', outcomes[0]],
      ['phone', outcomes[1]],
      ['search', outcomes[2]],
      ['chart', outcomes[3]],
      ['shield', outcomes[4]],
      ['copy', 'A working copy you approve before anything goes live.'],
      ['calendar', 'A written progress note on day 7.'],
      ['person', 'Every login and file kept in your name.'],
    ],
    how: schedule,
    terms: [
      ['If the work is not finished', 'If something in the written scope is not done on the copy by the agreed day, you keep what was done and do not pay the second half.'],
      ['After it goes live', answer(breakQuestion)],
      ...audience.map(item => [item.title, item.body]),
    ],
    proofNote: practiceNote,
    work: ['corporate-website', 'technical-seo-on-my-portfolio', 'ecommerce-website'],
    questions: questionsFor('website-fix'),
  },
  {
    slug: 'search-and-ai-answers',
    name: 'Search basics and AI answers',
    heading: 'Search basics and AI answers: pages that both can read',
    description: 'Search basics and AI answers: what I check, what you get and what I do not promise. Quoted in writing after the free site check.',
    lead: 'A search engine or an AI answer tool can only repeat what it can read on your pages. I check what it can open, fix the basics and show you what changed.',
    card: { price: 'Quoted in writing', when: 'After the free site check', body: 'Crawl access, titles, descriptions, structured data and the text your server sends, quoted by the number of pages.' },
    facts: [
      ['Price', 'Quoted in writing'],
      ['First step', 'The free site check'],
      ['Time', 'Stated in the written quote'],
      ['Promise', 'No ranking and no place in an AI answer is promised'],
    ],
    areas: [
      { id: 'crawl-title', label: 'Crawling', question: 'Is any page closed to search engines?', heading: 'Pages that can be opened', text: 'A page that a search engine cannot reach cannot show up for anyone, however good it is. I look for pages that are blocked in the robots file, missing from the sitemap or pointing search engines at a different address. On my first portfolio build none of the seven pages said which address was the real one, and there was no sitemap or robots file at all.', get: 'a list of what was blocked or missing, and the fixes made.',
        link: ['/work/technical-seo-on-my-portfolio', 'Technical SEO on my own portfolio'],
        pictures: [
          shot('gallery/search-sitemap-desktop.webp', 900, 620, 'The XML sitemap of my portfolio open in a browser, listing each page address', 'The sitemap of my live portfolio, as a search engine reads it.'),
          shot('gallery/portfolio-seo-urls-gate.webp', 1280, 800, 'Terminal output of a build check that counts URLs, canonical tags, Open Graph tags and sitemap entries', 'A build check on my earlier portfolio: canonical and sharing tags on 15 of 15 built pages.'),
        ] },
      { id: 'measure-title', label: 'Speed', question: 'How long does the page take to appear?', heading: 'Speed, measured before anything changes', text: 'Visitors leave a page that is slow to appear, and a search engine measures the same wait. I read your pages in PageSpeed Insights and write down the figures first, so there is something to compare against. Repairing speed belongs to the Website Fix; on my practice site it moved the mobile score from 78 to 85 in that tool.', get: 'the readings for your pages, with the tool named and the date.',
        link: ['/sample-fix', 'One Website Fix, measured before and after'],
        pictures: [shot('gallery/samplefix-after-pagespeed-mobile.webp', 1280, 1000, 'PageSpeed Insights mobile report of the practice company site after the fix', 'PageSpeed Insights on the practice site after the fix: performance 85, main content 4.0 s.')] },
      { id: 'meaning-title', label: 'Titles', question: 'What does a search result say about you?', heading: 'What each page says it is', text: 'The title and the description are often the first words a buyer reads about your business, before they open the site. I write one of each for every page in scope, saying what the page offers and who it is for. On the practice site, pages with a description went from 0 of 7 to 7 of 7.', get: 'a title and a description for each page in scope.',
        link: ['/blog/why-your-site-shows-no-description-in-google', 'Why a site shows no description in Google'],
        pictures: titleShots },
      { id: 'data-title', label: 'Structured data', question: 'Does your site say who you are?', heading: 'Structured data that names your business', text: 'Structured data is a short block in the page that states your company name, address of the site and what you do, in a form software can read without guessing. I add the types that fit your business and check that the block is valid. Below is the one on my practice company site.', get: 'structured data for your business, checked for errors.',
        link: ['/work/corporate-website', 'The practice company site'],
        pictures: [source('proof/source-data.webp', 920, 270, 'Page source of the practice company site showing its Organization block: name, address, email and description', 'The Organization block in the practice site’s page source.')] },
      { id: 'served-title', label: 'Server text', question: 'Is your text there before scripts run?', heading: 'Words in the page your server sends', text: 'Some sites draw their text only after a script runs, so a reader that does not run scripts gets an empty page. I check what your server sends and move the text into it where your platform allows. The two pictures here show the difference.', get: 'a before and after look at what your server sends.',
        pictures: [
          source('proof/served-before.webp', 920, 98, 'Page source of my portfolio with one empty element where the page should be', 'Before: the HTML my portfolio sent. The page is one empty element.'),
          source('proof/served-after.webp', 920, 176, 'Page source of the rebuilt portfolio with its heading and first paragraph written out', 'After: the same page built with its heading and text already in it.'),
        ] },
      { id: 'content-title', label: 'Answer pages', question: 'Do your pages answer real questions?', heading: 'Pages that answer the question asked', text: 'People search with questions. A page that asks the same question in its heading and answers it plainly gives a search engine and an AI tool something to quote. I wrote four articles like that on my own site, each with its sources linked, and I check your pages for the questions they leave unanswered.', get: 'a list of the questions your pages do not answer yet.',
        link: ['/blog', 'The articles on my own site'],
        pictures: [shot('gallery/search-article-desktop.webp', 1120, 760, 'An article on my portfolio with a question as its heading and a short answer below it', 'One of my articles: the question is the heading, the answer comes first.')] },
      { id: 'answers-title', label: 'AI answers', question: 'Who do answer tools name today?', heading: 'The questions your customers ask', text: 'I put those questions to search and AI answer tools and write down which businesses are named and which pages are cited, on one dated day. The answers change from run to run, so the record holds for that day only. It shows where you stand before the work, and the same questions can be asked again after it.', get: 'a dated table of the questions, who was named and which pages were cited.',
        record: {
          head: ['Question', 'Asked on', 'Businesses named', 'Pages cited'],
          rows: [1, 2, 3].map(number => ['Customer question ' + number, 'the date', 'as answered', 'as linked']),
          caption: 'Layout of the record you receive. No business is named here because it is filled in from your questions.',
        } },
    ],
    gets: [
      ['search', 'A check of what crawlers can open.'],
      ['stack', 'A sitemap and robots file that agree.'],
      ['page', 'Titles and descriptions for the pages in scope.'],
      ['category', 'Structured data that names your business.'],
      ['copy', 'The text of your pages in what the server sends.'],
      ['focus', 'A dated record of who the answer tools name.'],
      ['gauge', 'Google’s free readings, before and after.'],
      ['mail', 'A plain written list of what changed.'],
    ],
    how: [
      ['Free check', 'Send your address. I read your pages and say what is missing.'],
      ['Written quote', 'The pages in scope, the price and the date, before any work.'],
      ['Work on a copy', 'You approve the copy before anything goes live.'],
      ['Readings', 'The same checks again, so you can see what changed.'],
    ],
    terms: [
      ['Rankings', 'No ranking and no number of enquiries is promised. Those depend on your market and on Google.'],
      ['AI answers', 'Each tool decides what it names, and its answers change. What can be fixed is whether your pages can be read and say plainly what you do.'],
      ['Logins', 'None for the free check. Access to your site is asked for only after you accept the written quote.'],
    ],
    proofNote: 'The pictures come from my own practice site and portfolio, not from client work.',
    work: ['technical-seo-on-my-portfolio', 'corporate-website', 'blog-website'],
    questions: questionsFor('search-and-ai-answers'),
  },
]

// Every picture of one page, in reading order, for the full-size viewer.
export const areaPictures = page => page.areas.flatMap(area => area.pictures || [])

// Look up one service page by the slug in the address, and build its address.
export const servicePageForSlug = slug => servicePages.find(page => page.slug === slug)
export const servicePath = slug => '/services/' + slug
