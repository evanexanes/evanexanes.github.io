/*
Program name : caseStudies.js
Description  : Hold the three case studies behind the Work cards.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-12

History
Date          Description                       Programmer name
2026-12-12    Initial Implementation            EPPE
*/

// Each figure and date below comes from the project's public README or the Sample Fix page.
const picture = (name, alt) => ({ src: 'gallery/' + name + '.webp', width: 1280, height: 800, alt })

// One entry per featured project, in the order the Work page lists them.
export const caseStudies = [
  {
    slug: 'corporate-website',
    title: 'A four-page company site, built in Elementor and measured before and after a speed fix',
    category: 'Websites',
    skills: ['Elementor', 'Page speed'],
    opened: 'September 2026',
    role: 'Builder and tester',
    kind: 'Practice site for a made-up company',
    tools: ['WordPress', 'Elementor', 'OceanWP', 'Contact Form 7', 'Simply Static'],
    address: 'evanexanes.github.io/corporate-website',
    hero: picture('corporate-home-desktop', 'Home page of the practice company website'),
    summary: 'I built a four-page WordPress site for a company that does not exist, exported it as a static copy for GitHub Pages, and measured it with Lighthouse before and after a speed fix.',
    problem: 'A page builder site can look finished and still load slowly on a phone. I wanted a site I could break, repair and measure in the open, without touching a real business.',
    diagnosis: { heading: 'How I found the faults', text: 'I measured a frozen copy of the site with PageSpeed Insights and Lighthouse on mobile settings, then listed what held it back: a 5.3 second wait for the main content, a menu button of 12 by 18 pixels, and pages with no description.', link: { to: '/sample-fix', label: 'Read the full Sample Fix' } },
    steps: [
      ['28 September 2026', 'Opened the repository for the static copy of the WordPress site.'],
      ['4 December 2026', 'Measured the live demo with Lighthouse 13.6.0 on mobile settings, median of three runs, and measured the frozen copy from before the speed fix on the same day.'],
    ],
    results: [
      ['Lighthouse performance, before the speed fix', '71, with a largest contentful paint of 5.3 seconds'],
      ['Lighthouse performance, speed fix alone', '81, with a largest contentful paint of 3.1 seconds'],
      ['Lighthouse on the live demo today', 'Performance 86, accessibility 93, best practices 100, largest contentful paint 2.7 seconds'],
    ],
    source: 'Lighthouse 13.6.0, mobile settings with simulated throttling, median of three runs from a laptop on 4 December 2026. The last row was measured after a later content clean-up removed several sections, so the speed fix is not the only reason for the change. The SEO score is left out because the demo pages carry a noindex tag.',
    gallery: [
      { ...picture('corporate-home-desktop', 'Home page of the practice company website on a desktop'), caption: 'Home page on a desktop screen.' },
      { ...picture('corporate-services-desktop', 'Services page of the practice company website on a desktop'), caption: 'Services page on a desktop screen.' },
      { src: 'gallery/corporate-home-phone.webp', width: 780, height: 1688, alt: 'Home page of the practice company website on a phone', caption: 'Home page on a phone.' },
    ],
    links: { live: 'https://evanexanes.github.io/corporate-website/', code: 'https://github.com/evanexanes/corporate-website' },
  },
  {
    slug: 'motopulse',
    title: 'A terminal app that ranks open motorcycle jobs by how overdue they are',
    category: 'School projects',
    skills: ['Python', 'Priority queue'],
    opened: 'October 2026',
    role: 'Co-author with a classmate',
    kind: 'Course project, Data Structures',
    tools: ['Python 3.8+', 'heapq', 'JSON', 'SHA-256'],
    address: null,
    hero: picture('motopulse-alerts-desktop', 'MotoPulse terminal showing the motorcycle menu and a ranked list of open jobs'),
    summary: 'A classmate and I built MotoPulse for a data structures course. It tracks motorcycles and service jobs and puts the most overdue job at the top of the list.',
    problem: 'A list of due services does not say which one to do first. A job due next month and an oil change that is already late look the same in a plain list.',
    diagnosis: { heading: 'How it decides what is urgent', text: 'Open jobs sit in a priority queue built with heapq. The score adds the kilometres overdue to a date score: 10 points for each day overdue, 7 on the due date and 1 to 6 in the week before.' },
    steps: [
      ['8 October 2026', 'Opened the public repository for the project.'],
      ['Last update, 9 November 2026', 'The repository now has a header and comments in both files, and the urgency score no longer drops to 0 on the due date, which used to rank a job due tomorrow above one due today.'],
    ],
    results: [
      ['Accounts', 'Register, log in and reset a password; passwords and recovery answers are saved as SHA-256 hashes'],
      ['Jobs', 'Nine standard jobs with their usual intervals, plus custom jobs'],
      ['Undo', 'A stack reverses new motorcycles, mileage updates, scheduled tasks, completed work and edits'],
    ],
    source: 'Features as listed in the MotoPulse README. This is class work with demo data, so there are no user numbers. What I would change today: a salted slow hash such as bcrypt instead of plain SHA-256, a date picker instead of typed dates, and a real database instead of one JSON file.',
    gallery: [
      { ...picture('motopulse-priority-desktop', 'MotoPulse prioritized alerts with two overdue jobs above two upcoming jobs'), caption: 'The prioritized alerts. The two overdue jobs, scores 790 and 340, rank above the two upcoming ones.' },
      { ...picture('motopulse-garage-desktop', 'MotoPulse garage list and the schedule screen for an engine oil change'), caption: 'The garage list and the schedule screen, which fills in the saved 2,000 km interval and the due mileage.' },
      { ...picture('motopulse-history-desktop', 'MotoPulse maintenance history with total expenses and an undone log entry'), caption: 'The service log with a running total of ₱1,130.00, then the undo stack reverting the last log entry.' },
    ],
    links: { live: null, code: 'https://github.com/evanexanes/motopulse' },
  },
  {
    slug: 'nctn-bank-java',
    title: 'A Java bank simulator that locks an account after three wrong passwords',
    category: 'School projects',
    skills: ['Java', 'Swing'],
    opened: 'October 2026',
    role: 'Co-author with a classmate',
    kind: 'Course project, Intermediate Programming',
    tools: ['Java 9+', 'Swing', 'JOptionPane dialogs'],
    address: null,
    hero: picture('nctn-main-menu-desktop', 'NCTN Bank main menu dialog'),
    summary: 'A classmate and I built a small banking app with Swing dialogs: accounts, deposits, withdrawals, transfers, a transaction history and an admin menu that unlocks accounts.',
    problem: 'A bank program has to refuse bad input and protect an account after repeated wrong passwords. I wanted the rules to live in one place, apart from the menus.',
    diagnosis: { heading: 'How the code is split', text: 'Bank manages the list of accounts and transfers between them. BankAccount holds one account: its balance, its history and its login lockout. BankingAppGUI draws the menus and calls the other two.' },
    steps: [
      ['8 October 2026', 'Opened the public repository for the project.'],
      ['Last update, 9 November 2026', 'The repository now has a header and comments in every file, amounts take up to two decimals, and an account number longer than nine digits is refused instead of throwing an error.'],
    ],
    results: [
      ['Login lockout', 'An account locks after 3 wrong passwords, and only the admin menu unlocks it'],
      ['Everyday banking', 'Balance, deposit, withdraw, transfer and a transaction list'],
      ['Account numbers', 'Start at 1001; amounts take up to two decimals'],
    ],
    source: 'Features as listed in the NCTN Bank README. This is class work, so there are no user numbers. What I would change today: save the data to a file or a database, hash the passwords, store money as whole centavos instead of a double, and keep the admin password out of the source.',
    gallery: [
      { ...picture('nctn-account-ops-desktop', 'NCTN Bank dialogs for creating account 1001 and transferring 350.00 to account 1002'), caption: 'Creating account 1001, then a transfer of 350.00 to account 1002.' },
      { ...picture('nctn-lockout-admin-desktop', 'NCTN Bank dialogs for a wrong password, the lockout and the admin unlock'), caption: 'A wrong password with one attempt left, the lock after 3 failed attempts, then the admin menu unlocking the account.' },
      { ...picture('nctn-history-accounts-desktop', 'NCTN Bank transaction history and list of two sample accounts'), caption: 'A transaction history and the admin list of two sample accounts.' },
    ],
    links: { live: null, code: 'https://github.com/evanexanes/nctn-bank-java' },
  },
]

// Look up one case study by the slug in the address.
export const caseStudyForSlug = slug => caseStudies.find(study => study.slug === slug)
export const hasCaseStudy = slug => caseStudies.some(study => study.slug === slug)
