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
2026-12-10    Footer moved to siteCopy          EPPE
2026-12-10    Redesign 2: rebuild Services      EPPE
2026-12-10    Add dotted progression, clean row EPPE
2026-12-10    Distinct Step 3 Rebuild image   EPPE
*/

/* Structured section copy drawn verbatim from src/site/services-deck.txt. */
export const servicesCopy = {
  meta: {
    title: 'Services | The Website Fix and Rebuild by Evan Exanes',
    description:
      'Full scope, exclusions, 14-day timeline and USD 600 fixed price for the Website Fix on up to 10 pages, plus how a Rebuild is quoted.',
  },
  hero: {
    audience: 'For small service businesses on WordPress, Wix or a template site',
    h1: 'The Website Fix: USD 600, finished in 14 days',
    sub: 'I repair slow loading, broken phone layouts, search basics and your enquiry path on a copy first, then show you the readings before and after.',
    secondary: 'Read the Sample Fix first',
    secondaryHref: '/sample-fix.html',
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
  ladder: {
    eyebrow: 'How the work runs',
    h2: 'Each step priced clearly, and you can stop after checking your site',
    intro: 'Start with a free check of your live pages before paying anything.',
    linkLabel: 'Read the Sample Fix first',
    linkHref: '/sample-fix.html',
    steps: [
      {
        slug: 'step-check',
        num: '1',
        title: 'Free Site Check',
        price: 'Free',
        timing: 'Within 2 working days',
        body: 'Send your name, email and website URL. I measure speed, phone layout and search basics and tell you whether the Fix fits.',
        image: {
          src: '/assets/shots/samplefix-before-pagespeed-mobile.webp',
          alt: 'Mobile PageSpeed baseline diagnostic measurement',
          width: 1280,
          height: 1000,
        },
      },
      {
        slug: 'step-fix',
        num: '2',
        title: 'The Website Fix',
        price: 'USD 600',
        timing: '14 days (USD 300 start, USD 300 handover)',
        body: 'Up to 10 pages repaired on an isolated working copy, approved by you before anything switches live.',
        image: {
          src: '/assets/shots/samplefix-after-desktop.webp',
          alt: 'Repaired website reviewed on a staging copy before publishing live',
          width: 1440,
          height: 900,
        },
      },
      {
        slug: 'step-rebuild',
        num: '3',
        title: 'Full Rebuild',
        price: 'Quoted in writing',
        timing: 'Scoped after inspection',
        body: 'Recommended only when fragile templates or broken themes cannot hold repairs reliably.',
        image: {
          src: '/assets/shots/blog-home-desktop.webp',
          alt: 'Structured multi-page website rebuild rendered on desktop',
          width: 1280,
          height: 800,
        },
      },
    ],
  },
  fix: {
    h2: 'What the Website Fix covers, and how the 14 days run',
    body: 'One fixed job on your existing site of 10 pages or fewer. Every item is agreed in writing before you pay anything.',
    termsHeading: 'Price, payment split and acceptance terms',
    termsBody:
      'Fixed fee of USD 600 for up to 10 pages, with no monthly retainer: USD 300 at written scope sign-off, and USD 300 at handover only after you review the working copy and see the before-and-after readings. If something in the written scope is not done on the copy by the agreed day, you keep what was done and do not pay the second half. I take up to two Fixes a month so each job finishes inside 14 days.',
    outcomesHeading: 'Included in the USD 600 Fix',
    outcomes: [
      {
        slug: 'backup-baseline',
        badge: '01',
        title: 'Backup, working copy and baseline',
        body: 'a full backup of your live site, a separate working copy, and baseline PageSpeed Insights and Rich Results readings.',
      },
      {
        slug: 'speed-repairs',
        badge: '02',
        title: 'Speed repairs on your current build',
        body: 'removing the technical bottlenecks slowing phone and desktop loading without rebuilding your site.',
      },
      {
        slug: 'mobile-enquiry',
        badge: '03',
        title: 'Mobile layout and enquiry path',
        body: 'fixing cramped phone layouts, tap targets and broken buttons so visitors can enquire cleanly on a phone.',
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
        body: 'milestone notes sent during working hours (07:00 to 09:00 and 16:00 to 19:00 Manila time) and a full walkthrough of every change.',
      },
    ],
    evidenceStrip: [
      {
        slug: 'speed-after',
        src: '/assets/shots/samplefix-after-pagespeed-mobile.webp',
        alt: 'Mobile PageSpeed score lifted to 85 after cleanup',
        caption: 'Mobile speed: 78 to 85',
        width: 1280,
        height: 1000,
      },
      {
        slug: 'phone-after',
        src: '/assets/shots/samplefix-after-phone.webp',
        alt: 'Working enquiry button visible on first phone screen',
        caption: 'First-screen phone enquiry path',
        width: 780,
        height: 1688,
      },
      {
        slug: 'schema-gate',
        src: '/assets/shots/portfolio-seo-jsonld-gate.webp',
        alt: 'Automated JSON-LD schema check passing across all pages',
        caption: 'Verified structured data and URLs',
        width: 1280,
        height: 800,
      },
    ],
    stepsHeading: 'The 14 days: your part and my part',
    stepsIntro:
      'The 14 days start when I get working access to your site. Your part takes about 1 to 2 hours in total, which is an estimate.',
    laneLabels: {
      stage: 'Stage',
      you: 'Your part',
      me: 'My part',
    },
    steps: [
      {
        slug: 'before-you-pay',
        when: 'Before you pay',
        you: 'ask for a free site check.',
        me: 'email your readings within 2 working days and say whether the Fix fits.',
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
        you: 'go through the final readings and changes with me, then pay the second USD 300.',
        me: 'run the final readings, record every change and hand over every file.',
      },
    ],
    safetyHeading: 'Your live site stays safe while I work',
    safetyBody:
      'Nothing is edited directly on your live site. I take a full backup first, build and test every repair on a separate working copy, and switch it live only after you approve it. Every login, account and file stays in your name.',
    flowAriaLabel: 'Copy-first safety workflow',
    safetyNodes: [
      { slug: 'live-site', num: '01', title: 'Live site', note: 'Untouched while work runs' },
      { slug: 'full-backup', num: '02', title: 'Full backup', note: 'Saved before any edit' },
      { slug: 'working-copy', num: '03', title: 'Working copy', note: 'Every fix tested here' },
      { slug: 'your-approval', num: '04', title: 'Your approval', note: 'You inspect before switch' },
      { slug: 'live-switch', num: '05', title: 'Live switch', note: 'Published with restore path' },
    ],
    safetyFlow:
      'Live site (untouched) → Full backup kept safely + Separate working copy → You inspect and approve → Live switch.',
    restore:
      'Way back: if a page, form or feature that worked on the pre-work backup stops working within 14 days of going live because of the Fix, I restore it from the backup straight away and repair it within 3 working days at no charge.',
  },
  rebuild: {
    h2: 'Fix or Rebuild: how we decide',
    body: 'Patching a broken foundation wastes money, and rebuilding a site that only needs repairs wastes more. I inspect your site during the free check and put the recommendation in writing.',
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
        rebuild: 'frequent crashes, a locked-down builder or fragile legacy code.',
      },
      {
        slug: 'site-size',
        criteria: 'Site size',
        fix: 'up to 10 pages on WordPress, Wix or a template builder.',
        rebuild: 'over 10 pages, a product catalogue shop or a new platform.',
      },
      {
        slug: 'price',
        criteria: 'Price',
        fix: 'USD 600 fixed.',
        rebuild: 'quoted in writing after I look at your site.',
      },
      {
        slug: 'timeline',
        criteria: 'Timeline',
        fix: '14 days from working site access.',
        rebuild: 'scoped per site in writing after inspection.',
      },
      {
        slug: 'how-chosen',
        criteria: 'How it is chosen',
        fix: 'agreed in writing before you pay.',
        rebuild: 'recommended only in writing after I inspect your site, never picked from a menu.',
      },
    ],
  },
  fit: {
    h2: 'Who this is for, and what sits outside it',
    forHeading: 'Who the Website Fix fits',
    forBody:
      'Owners of small service businesses with a WordPress, Wix or template site of up to 10 pages: trades, clinics, agencies, consultants and local firms whose site loads slowly, breaks on a phone or misses basic search setup.',
    notHeading: 'Not included in the USD 600 Fix',
    excluded: [
      { slug: 'redesigns', text: 'Full redesigns or platform migrations.' },
      { slug: 'shops', text: 'online shops with a product catalogue.' },
      { slug: 'over-10', text: 'sites over 10 pages unless quoted as a Rebuild.' },
      { slug: 'retainers', text: 'monthly retainers or later edits.' },
      { slug: 'rankings', text: 'link schemes, ranking or enquiry promises.' },
      { slug: 'hosting', text: 'buying hosting, domains, themes or licences.' },
      { slug: 'copy-copyright', text: 'writing new copy or resolving image-copyright claims.' },
    ],
  },
  faq: {
    h2: 'Questions about the Website Fix',
    items: [
      {
        slug: 'page-count',
        q: 'What counts towards the 10 pages?',
        a: 'Up to 10 standard pages on WordPress, Wix or a template builder are covered by USD 600. I check and confirm your exact page count during the free site check before any scope is agreed. Larger sites or product shops are quoted in writing as a Rebuild.',
      },
      {
        slug: 'owner-time',
        q: 'How much of my time does this take?',
        a: 'About 1 to 2 hours across the 14 days, which is an estimate: sharing access to your site, reading the day-7 note, inspecting the working copy and going through the final readings with me.',
      },
      {
        slug: 'rebuild-fit',
        q: 'What if my site needs a Rebuild instead of a Fix?',
        a: 'If the free site check shows a Fix will not make your site fast and steady, I tell you plainly in my email reply and send a separate written Rebuild quote with the same copy-first safety and full login control.',
      },
      {
        slug: 'rankings',
        q: 'Can you promise top Google rankings or more enquiries?',
        a: "No. Technical work removes speed, mobile layout, search-basics and contact-path faults, measured at handover with Google's free tools. Rankings and enquiry numbers depend on your market and on Google, and I never use link schemes.",
      },
      {
        slug: 'rollback',
        q: 'What happens if something breaks after going live?',
        a: 'If any page, form or feature that worked on your pre-work backup stops working within 14 days because of the Fix, I restore it from the backup straight away and repair it within 3 working days at no charge.',
      },
    ],
  },
};
