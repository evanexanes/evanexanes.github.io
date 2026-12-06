/*
Program name : servicesCopy.js
Description  : Approved verbatim copy for every section of the Services page.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-06

History
Date          Description                       Programmer name
2026-12-06    Initial Implementation            EPPE
2026-12-06    Link footer Sample Fix to page  EPPE
2026-12-07    Squash for launch                 EPPE
*/

import { homeCopy } from './homeCopy.js';

/* Structured section copy drawn verbatim from the approved Services copy deck. */
export const servicesCopy = {
  meta: {
    title: 'Services | The Website Fix and Rebuild by Evan Exanes',
    description:
      'Full scope, exclusions, 14-day timeline and USD 600 fixed price for the Website Fix on sites up to 10 pages, plus how we decide if you need a Rebuild.',
  },
  cta: {
    button: 'Book a 30-minute call',
    fud: 'USD 300 at scope sign-off, USD 300 at handover. No monthly retainer, and I check your site before our free call.',
  },
  hero: {
    proofTop: 'For small service businesses on WordPress, Wix or a template site',
    h1: 'The Website Fix: USD 600, finished in 14 days',
    sub: 'I repair slow loading, broken phone layouts, search basics and your enquiry path on a working copy first, then show you the readings before and after.',
    stripPrefix: 'Want proof first? Read the ',
    stripSampleLabel: 'Sample Fix',
    stripSampleHref: './#sample-fix',
    stripMiddle: ' on a real practice site, or check my ',
    stripAboutLabel: '33 certificates',
    stripAboutHref: '06-about.html',
    stripSuffix: '.',
    packAriaLabel: 'Handover package summary',
    packLabel: 'What you receive at handover',
    benefits: [
      { slug: 'backup', number: '1', text: 'Full backup taken before any work starts' },
      { slug: 'working-copy', number: '2', text: 'Working copy approved by you before it goes live' },
      { slug: 'readings', number: '3', text: 'Before-and-after PageSpeed Insights and Rich Results readings' },
      { slug: 'ownership', number: '4', text: 'Every login, account and file kept in your name' },
    ],
    stats: [
      { slug: 'fixed-fee', label: 'Fixed fee', value: 'USD 600' },
      { slug: 'turnaround', label: 'Turnaround', value: '14 days' },
    ],
  },
  scope: {
    h2: 'What is included, and what is not',
    body: 'One-off technical work on your existing site of 10 pages or fewer. Every item is agreed in writing before you pay.',
    includedHeading: 'Included in the USD 600 Fix',
    included: [
      {
        slug: 'backup-baseline',
        title: 'Backup, working copy and baseline',
        body: 'a full backup of your live site, a separate working copy, and baseline PageSpeed Insights and Rich Results readings.',
        image: {
          src: 'assets/shots/samplefix-before-speed-crop.webp',
          alt: 'Baseline PageSpeed reading',
          width: 56,
          height: 56,
        },
      },
      {
        slug: 'speed-repairs',
        title: 'Speed repairs on your current build',
        body: 'removing the technical bottlenecks slowing phone and desktop loading without rebuilding your site.',
        image: {
          src: 'assets/shots/samplefix-before-speed-crop.webp',
          alt: 'Speed repair evidence',
          width: 56,
          height: 56,
        },
      },
      {
        slug: 'mobile-enquiry',
        title: 'Mobile layout and enquiry path',
        body: 'fixing cramped phone layouts, tap targets and broken buttons so visitors can enquire cleanly on a phone.',
        image: {
          src: 'assets/shots/samplefix-after-phone.webp',
          alt: 'Mobile layout after fix',
          width: 56,
          height: 56,
        },
      },
      {
        slug: 'search-basics',
        badge: '04',
        title: 'Search basics and business details',
        body: "page titles, descriptions, sitemap and valid structured data checked in Google's Rich Results Test.",
      },
      {
        slug: 'written-updates',
        badge: '05',
        title: 'Written updates and handover',
        body: 'milestone notes, calls in your morning or evening, and a walkthrough of every change.',
      },
    ],
    excludedHeading: 'Not included',
    excluded: [
      { slug: 'redesigns', text: 'full redesigns or migrations.' },
      { slug: 'retainers', text: 'monthly retainers or later edits.' },
      { slug: 'rankings', text: 'link schemes, ranking or enquiry promises.' },
      { slug: 'hosting', text: 'buying hosting, domains, themes or licences.' },
      { slug: 'copy-copyright', text: 'writing new copy or resolving image-copyright claims.' },
    ],
  },
  compare: {
    h2: 'Fix or Rebuild: how we decide on the call',
    body: 'Patching a broken foundation wastes money, and rebuilding a site that only needs repairs wastes more. I check your site beforehand so we pick the right job together.',
    columns: [
      { slug: 'criteria', label: 'Criteria' },
      { slug: 'fix', label: 'Website Fix' },
      { slug: 'rebuild', label: 'Rebuild' },
    ],
    rows: [
      {
        slug: 'when-it-fits',
        criteria: 'When it fits',
        fix: 'your current site can load fast and stay steady once repaired in place.',
        rebuild: 'frequent crashes, a locked-down builder, or fragile legacy code.',
      },
      {
        slug: 'site-size',
        criteria: 'Site size',
        fix: 'up to 10 pages on WordPress, Wix or a template builder.',
        rebuild: 'over 10 pages, a product catalogue shop, or a new platform.',
      },
      {
        slug: 'price',
        criteria: 'Price',
        fix: 'USD 600 fixed.',
        rebuild: 'quoted in writing after the call.',
      },
      {
        slug: 'timeline',
        criteria: 'Timeline',
        fix: '14 days from working site access.',
        rebuild: 'scoped per site after the call.',
      },
      {
        slug: 'how-chosen',
        criteria: 'How it is chosen',
        fix: 'agreed on the call with a written scope.',
        rebuild: 'recommended only on the call, never picked from a menu.',
      },
    ],
  },
  how: {
    h2: 'How the 14 days run: your part and my part',
    body: 'The 14 days start from working site access. Your side takes roughly 1 to 2 hours in total (estimate).',
    laneLabels: {
      stage: 'Stage',
      you: 'Your part',
      me: 'My part',
    },
    steps: [
      {
        slug: 'before-you-pay',
        when: 'Before you pay',
        you: 'join the free 30-minute call.',
        me: 'check your site beforehand and walk through what I found.',
      },
      {
        slug: 'sign-off',
        when: 'Sign-off',
        you: 'approve the written scope, share access and pay USD 300.',
        me: 'confirm access and lock the handover date.',
      },
      {
        slug: 'day-1',
        when: 'Day 1',
        you: 'nothing needed; your live site stays untouched.',
        me: 'take a full backup, build the working copy and log baseline readings.',
      },
      {
        slug: 'day-7',
        when: 'Day 7',
        you: 'read a short written update.',
        me: 'send interim speed and search-basics readings from the working copy.',
      },
      {
        slug: 'by-day-14',
        when: 'By day 14',
        you: 'inspect the working copy and approve going live.',
        me: 'switch the approved changes live after your sign-off.',
      },
      {
        slug: 'handover',
        when: 'Handover',
        you: 'join the walkthrough and pay the second USD 300.',
        me: 're-run final readings live with you and hand over every file.',
      },
    ],
  },
  safety: {
    h2: 'Your live site stays safe while I work',
    body: 'Nothing is edited directly on your live website. I take a full backup first, build and test every repair on a separate working copy, and switch it live only after you approve it. Every login, account and file stays yours throughout.',
    flowAriaLabel: 'Copy-first safety workflow',
    nodes: [
      { slug: 'live-site', num: '01', title: 'Live site', note: 'Untouched while work runs' },
      { slug: 'full-backup', num: '02', title: 'Full backup', note: 'Saved before any edit' },
      { slug: 'working-copy', num: '03', title: 'Working copy', note: 'Every fix built & tested here' },
      { slug: 'your-approval', num: '04', title: 'Your approval', note: 'You inspect before switch' },
      { slug: 'live-switch', num: '05', title: 'Live switch', note: 'Published with restore path' },
    ],
    flow: 'Live site (untouched) -> Full backup kept safely + Separate working copy -> You inspect and approve -> Live switch.',
    rollback:
      'Way back: if a page, form or feature that worked on the pre-work backup stops working within 14 days of going live because of the Fix, I restore it from the backup straight away and repair it within 3 working days at no charge.',
  },
  terms: {
    h2: 'Price, payment split and acceptance terms',
    price: 'USD 600',
    priceLead: 'Fixed fee for up to 10 pages. No monthly retainer.',
    splits: [
      { slug: 'sign-off', amount: 'USD 300', when: 'At written scope sign-off' },
      { slug: 'handover', amount: 'USD 300', when: 'At handover after review' },
    ],
    body: 'Fixed fee of USD 600 for up to 10 pages, with no monthly retainer: USD 300 at written scope sign-off, and USD 300 at handover only after you review the working copy and see the before-and-after readings. If any item in the written scope is not finished on the working copy by the agreed handover day, you keep everything already done and do not pay the second USD 300. I take two Fixes a month so every job finishes inside 14 days, with calls at 07:00 to 09:00 and 16:00 to 19:00 Manila time.',
  },
  faq: {
    h2: 'Common questions before booking',
    items: [
      {
        slug: 'page-count',
        q: 'What counts towards the 10 pages?',
        a: 'Up to 10 standard pages on WordPress, Wix or a template builder are covered by USD 600. I confirm your exact page count before our call. Larger sites or product shops are scoped after the call.',
        defaultOpen: true,
      },
      {
        slug: 'owner-time',
        q: 'How much of my time does this take?',
        a: 'Roughly 1 to 2 hours across the 14 days (estimate): sharing access, checking the working copy, and joining the call and handover walkthrough.',
      },
      {
        slug: 'rebuild-fit',
        q: 'What if my site needs a Rebuild instead of a Fix?',
        a: 'If my pre-call check shows a Fix will not make your site fast and steady, I tell you plainly on the call and send a separate written Rebuild quote with the same copy-first safety and full login control.',
      },
      {
        slug: 'rankings',
        q: 'Can you promise top Google rankings or more enquiries?',
        a: "No. Technical work removes speed, mobile, search-basics and contact-path faults, measured on handover day with Google's free tools. Rankings and enquiry volume depend on your market and search algorithms, and I never use link schemes.",
      },
      {
        slug: 'rollback',
        q: 'What happens if something breaks after going live?',
        a: 'If any page, form or feature that worked on your pre-work backup stops working within 14 days because of the Fix, I restore it from the backup right away and repair it within 3 working days at no charge.',
      },
      {
        slug: 'write-first',
        q: 'Can I write first instead of booking a call?',
        a: 'Yes. Send your website address and a short note through the Contact page form or by email, and I reply within one working day.',
        linkPrefix: 'Yes. Send your website address and a short note through the ',
        linkText: 'Contact page',
        linkHref: '07-contact.html',
        linkSuffix: ' form or by email, and I reply within one working day.',
      },
    ],
  },
  closing: {
    h2: 'Want to see what is holding your website back?',
    body: "Book a 30-minute call, and I'll check your website's speed and search basics beforehand, so we look at real findings together. If the fixed-price Website Fix fits, we agree a written scope; if not, I tell you plainly.",
    bullets: [
      {
        slug: 'fixed-fee',
        text: 'Fixed USD 600 fee (USD 300 on sign-off, USD 300 at handover) for up to 10 pages, finished in 14 days.',
      },
      {
        slug: 'working-copy',
        text: 'Built and tested on a working copy backed by a full pre-work backup, with every login kept by you.',
      },
      {
        slug: 'readings-term',
        text: 'Before-and-after readings in PageSpeed Insights and Rich Results Test, plus a 14-day restore and 3-working-day repair term.',
      },
    ],
    proofPrefix: 'Check the ',
    proofSampleLabel: 'Sample Fix',
    proofSampleHref: './#sample-fix',
    proofMid1: ' on a real practice site, ',
    proofAboutLabel: '33 certificates',
    proofAboutHref: '06-about.html',
    proofMid2: " on About, or this site's ",
    proofGithubLabel: 'public code on GitHub',
    proofGithubHref: 'https://github.com/evanexanes/evanexanes.github.io',
    proofSuffix: '.',
  },
  footer: homeCopy.footer,
};
