/*
Program name : caseStudies.js
Description  : Hold the case studies behind the Work cards.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-12

History
Date          Description                       Programmer name
2026-12-12    Initial Implementation            EPPE
2026-12-12    Add the other six case studies    EPPE
2026-12-13    Fix one log sentence              EPPE
2026-12-13    Add second brain, group by type   EPPE
2026-12-13    Group the work by type            EPPE
2026-12-13    Rewrite the company site study    EPPE
2026-12-13    Deepen the other nine studies     EPPE
2026-12-13    Add the portfolio case study      EPPE
2026-12-13    Add the classmate site map test   EPPE
*/

// Each figure and date below comes from the project's public README or the Sample Fix page.
const picture = (name, alt) => ({ src: 'gallery/' + name + '.webp', width: 1280, height: 800, alt })

// One entry per project, in the order the Work page lists them. A `project` field names the
// project when the address is cleaner than the repository name.
export const caseStudies = [
  {
    slug: 'corporate-website',
    title: 'A four-page company site, built in Elementor and measured before and after a speed fix',
    category: 'Websites',
    skills: ['Elementor', 'Page speed'],
    opened: 'September 2026',
    role: 'Builder and tester',
    kind: 'Practice site for a made-up company',
    tools: ['WordPress', 'Elementor', 'OceanWP', 'Contact Form 7', 'Simply Static', 'Lighthouse', 'PageSpeed Insights'],
    address: 'evanexanes.github.io/corporate-website',
    hero: picture('corporate-home-desktop', 'Home page of the practice company website'),
    summary: 'I built a four-page WordPress site for a made-up company, then fixed it. Lighthouse mobile performance went from 71 to 81, the main content from 5.3 to 3.1 seconds, and blocking time got worse.',
    problem: 'A site made in a page builder can look finished on a desktop and still be hard to use on a phone. This one offered no way to enquire on the first screen, had a menu button of 12 by 18 pixels and gave search engines no page descriptions. I wanted a site I could measure, break and repair in public, without touching a real business.',
    diagnosis: { heading: 'How I found the faults', text: 'Before changing anything I froze a copy of the pages, so anyone can still open the starting point. I measured that copy with PageSpeed Insights and with Lighthouse 13.6.0 on mobile settings, then opened it at phone width and wrote down what a visitor meets. Most of the weight was a 247 KB hero photo sized for desktop monitors, a 154 KB icon font used for four icons, five font stylesheets covering scripts the site never uses, and code from WordPress widgets that were not on any page.', link: { to: '/sample-fix', label: 'Read the full Sample Fix' } },
    steps: [
      ['28 September 2026', 'Exported the WordPress site as a static copy for GitHub Pages, with a noindex tag that keeps the demo out of search.'],
      ['10 November 2026', 'Added a documentation header to each exported page and converted the uploaded pictures to WebP.'],
      ['4 December 2026', 'Removed the phone number and home address, then froze the original pages as the Before copy.'],
      ['4 December 2026', 'Cut the hero photo to a 55 KB version for phones, swapped the icon font for four inline icons, trimmed the font files and removed the unused scripts.'],
      ['4 December 2026', 'Put a Free Consultation button on the first phone screen, made the menu button 44 by 44 pixels and turned the header email into a link.'],
      ['4 December 2026', 'Wrote a title and a description for all 7 exported pages, added Organization structured data to Home and added a sitemap.'],
      ['4 December 2026', 'Replaced placeholder branding and invented figures in a separate clean-up, then measured the live demo again.'],
    ],
    results: [
      ['Lighthouse performance, speed fix alone', '71 before, 81 after'],
      ['Main content on a phone', '5.3 seconds before. After: 3.1 seconds in Lighthouse and 4.0 in one PageSpeed Insights run, which is still slow'],
      ['Page weight on a phone', '1,067 KB before, 691 KB after'],
      ['What got worse', 'Lighthouse blocking time rose from 333 ms to 472 ms, and I did not look into why'],
      ['Live demo after the clean-up', 'Performance 86, accessibility 93, best practices 100, main content 2.7 seconds'],
      ['What I would do next', 'Explain the blocking time first, then trim the theme stylesheet and web fonts'],
    ],
    source: 'Lighthouse 13.6.0, mobile settings with simulated throttling, median of three runs from a laptop on 4 December 2026, and one PageSpeed Insights run on each version. The last measured row follows a content clean-up that removed several sections, so the speed fix is not the only reason for that change. The SEO score is left out because the demo pages carry a noindex tag.',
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
    category: 'Apps and programs',
    skills: ['Python', 'Priority queue'],
    opened: 'October 2026',
    role: 'Co-author with a classmate',
    kind: 'Course project, Data Structures',
    tools: ['Python 3.8+', 'heapq', 'JSON', 'SHA-256'],
    address: null,
    hero: picture('motopulse-alerts-desktop', 'MotoPulse terminal showing the motorcycle menu and a ranked list of open jobs'),
    summary: 'A classmate and I built MotoPulse for a data structures course. It tracks motorcycles and service jobs and puts the most overdue job at the top of the list.',
    problem: 'A list of due services does not say which one to do first. A job due next month and an oil change that is already late look the same in a plain list. An owner with more than one motorcycle also has to keep mileage, due dates and past costs somewhere. We built it as a first-year team project for a data structures course, and the ranking of open jobs puts that course to use.',
    diagnosis: { heading: 'How it decides what is urgent', text: 'Open jobs sit in a priority queue built with heapq. Each job gets a score made of the kilometres past its due mileage plus a date score. The date score is 0 more than a week before the due date, climbs from 1 to 6 in the last week, is 7 on the day and then grows by 10 for each day overdue, never dropping below 7. The job with the highest score comes out first. The menus sit in one file, and the data model and the saving sit in another.' },
    steps: [
      ['8 October 2026', 'Published the project on GitHub and credited the pair work and the course in the README.'],
      ['9 November 2026', 'Added a header block, comments and docstrings to both files.'],
      ['9 November 2026', 'Fixed the urgency score, which fell to 0 on the due date and ranked a job due tomorrow above one due today.'],
      ['Last update, 9 November 2026', 'Offered each standard job’s usual interval as the default, and made a password reset require the recovery answer.'],
    ],
    results: [
      ['Accounts', 'Register, log in and reset a password; passwords and recovery answers are saved as SHA-256 hashes'],
      ['Jobs', 'Nine standard jobs with their usual intervals, plus custom jobs'],
      ['Service log', 'Each completed job is recorded with its date and cost, with a total per motorcycle'],
      ['Undo', 'A stack reverses new motorcycles, mileage updates, scheduled tasks, completed work and edits'],
      ['Running it', 'Python 3.8 or newer, no packages to install, and everything saved to one local JSON file'],
      ['What I would do next', 'A salted slow hash such as bcrypt in place of plain SHA-256, a date picker in place of typed dates and a real database in place of the JSON file'],
    ],
    source: 'Features and changes as listed in the MotoPulse README and commit history. This is class work with demo data, so there are no user numbers.',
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
    category: 'Apps and programs',
    skills: ['Java', 'Swing'],
    opened: 'October 2026',
    role: 'Co-author with a classmate',
    kind: 'Course project, Intermediate Programming',
    tools: ['Java 9+', 'Swing', 'JOptionPane dialogs'],
    address: null,
    hero: picture('nctn-main-menu-desktop', 'NCTN Bank main menu dialog'),
    summary: 'A classmate and I built a small banking app with Swing dialogs: accounts, deposits, withdrawals, transfers, a transaction history and an admin menu that unlocks accounts.',
    problem: 'A bank program has to refuse bad input and protect an account after repeated wrong passwords. It also has to keep a record of what happened to each account. In a first project these rules can easily end up scattered through the menu code, where one menu checks something another forgets. I wanted the account rules to live apart from the menus.',
    diagnosis: { heading: 'How the code is split', text: 'Bank manages the list of accounts and the transfers between them. BankAccount holds one account: its balance, its history and its login lockout. The third wrong password sets the lock, and only an admin reset clears it. BankingAppGUI draws the menus as Swing dialog boxes and calls the other two.' },
    steps: [
      ['8 October 2026', 'Published the project on GitHub and credited the pair work and the course in the README.'],
      ['9 November 2026', 'Added a header block and comments to every source file.'],
      ['9 November 2026', 'Let amounts take up to two decimals. Before this only whole numbers worked, and a negative deposit got the wrong message.'],
      ['Last update, 9 November 2026', 'Refused account numbers longer than nine digits, which had caused an error.'],
    ],
    results: [
      ['Login lockout', 'An account locks after 3 wrong passwords, and only the admin menu unlocks it'],
      ['Everyday banking', 'Balance, deposit, withdraw, transfer and a transaction list'],
      ['Admin menu', 'Unlock or reset an account and view all accounts'],
      ['Account numbers', 'Start at 1001; amounts take up to two decimals'],
      ['What it does not do', 'Data lives in memory, so closing the app erases every account'],
      ['What I would do next', 'Save to a file or a database, hash the passwords, store money in whole centavos and keep the admin password out of the source'],
    ],
    source: 'Features and changes as listed in the NCTN Bank README and commit history. This is class work, so there are no user numbers.',
    gallery: [
      { ...picture('nctn-account-ops-desktop', 'NCTN Bank dialogs for creating account 1001 and transferring 350.00 to account 1002'), caption: 'Creating account 1001, then a transfer of 350.00 to account 1002.' },
      { ...picture('nctn-lockout-admin-desktop', 'NCTN Bank dialogs for a wrong password, the lockout and the admin unlock'), caption: 'A wrong password with one attempt left, the lock after 3 failed attempts, then the admin menu unlocking the account.' },
      { ...picture('nctn-history-accounts-desktop', 'NCTN Bank transaction history and list of two sample accounts'), caption: 'A transaction history and the admin list of two sample accounts.' },
    ],
    links: { live: null, code: 'https://github.com/evanexanes/nctn-bank-java' },
  },
  {
    slug: 'portfolio',
    title: 'My own portfolio: built in public, moved to React and tested before every release',
    category: 'Websites',
    skills: ['React', 'Web design'],
    opened: 'September 2026',
    role: 'Designer, builder and tester',
    kind: 'My own site',
    tools: ['React', 'React Router', 'Vite', 'Vitest', 'Testing Library', 'GitHub Pages'],
    address: 'evanexanes.github.io',
    hero: picture('portfolio-home-desktop', 'Home page of my portfolio on a desktop screen'),
    summary: 'This is the site you are reading. I started it in September 2026, moved it to React in December and gave it one colour system for a light and a dark theme.',
    problem: 'A list of skills does not show whether someone can finish a website. I wanted one place where a visitor can see my work, read how each piece was made and ask for help. The site also had to be easy to use on a phone, readable in both themes and safe to change without breaking a page I was not looking at.',
    diagnosis: { heading: 'How I built and check it', text: 'The pages are React components, and the text for projects and services sits in data files, so a new project needs no new layout. The build writes each address as its own HTML file with its own title and description. Tests read the pages the way a visitor does, by headings, links and buttons. Other tests keep the colour pairs above a contrast limit, and a script checks that each source file keeps its header.' },
    steps: [
      ['14 September 2026', 'Had three classmates review the planned site map. All three questioned a section called “Proof”, so I removed it.'],
      ['28 September 2026', 'Published the first version: a home page, four case studies, an about page and a contact page.'],
      ['22 November 2026', 'Moved the pages to one shared layout with one header and one footer.'],
      ['10 December 2026', 'Rebuilt the site as a React app with Vite and React Router.'],
      ['12 December 2026', 'Added a case study for each project and rebuilt the service pages.'],
      ['13 December 2026', 'Applied a 60-30-10 colour system, rebuilt the phone menu and the contact page, and added a back to top button.'],
    ],
    results: [
      ['Colour', 'Cream covers most of a page, deep denim the large blocks and cornflower only buttons and markers'],
      ['Text links', 'Cornflower on cream was too faint to read, so links in the light theme use a darker blue'],
      ['Tests', 'The automated tests, lint and the header check all passed on 13 December 2026'],
      ['Speed', 'Lighthouse on the Home page: performance 98, accessibility 100, best practices 100, SEO 100, main content 2.3 seconds'],
      ['What I would do next', 'Measure the published site, because a preview on my own computer has no real network or server delay'],
    ],
    source: 'Dates come from the Git history of the site, except the site map review, which comes from my project notes. Speed figures are Lighthouse 13.8.0, mobile settings, median of three runs against a preview of the build on my own computer, on 13 December 2026, not against the published site.',
    gallery: [
      { ...picture('portfolio-work-desktop', 'Work page of my portfolio, with projects grouped by type'), caption: 'The Work page, grouped by type of work.' },
      { ...picture('portfolio-contact-desktop', 'Contact page of my portfolio, with a form beside the next steps'), caption: 'The contact page: two equal halves on a wide screen.' },
      { ...picture('portfolio-home-dark-desktop', 'Home page of my portfolio in the dark theme'), caption: 'The dark theme.' },
      { src: 'gallery/portfolio-home-phone.webp', width: 780, height: 1688, alt: 'Home page of my portfolio on a phone', caption: 'Home page on a phone.' },
    ],
    links: { live: 'https://evanexanes.github.io/', code: 'https://github.com/evanexanes/evanexanes.github.io' },
  },
  {
    slug: 'blog-website',
    title: 'A travel blog that readers can browse by kind of trip or by place',
    category: 'Websites',
    skills: ['WordPress', 'Content modelling'],
    opened: 'September 2026',
    role: 'Builder',
    kind: 'Practice site with sample text',
    tools: ['WordPress', 'Blocksy', 'Custom Post Type UI', 'Contact Form 7', 'Simply Static'],
    address: 'evanexanes.github.io/blog-website',
    hero: picture('blog-home-desktop', 'Home page of the travel blog with its search bar over a green hillside road'),
    summary: 'I built a travel blog in WordPress with 32 posts, six categories and a custom Destinations taxonomy, then exported it as a static copy for GitHub Pages.',
    problem: 'A blog sorted only by category cannot answer what there is to do in Dubai. One list of categories forces a choice between filing a post under hotels and filing it under Dubai. I wanted every post reachable by the kind of trip and by the place, without mixing the two ideas. With 32 posts, a reader cannot be expected to scroll until they find the right one.',
    diagnosis: { heading: 'How the posts are sorted', text: 'Categories hold the kind of post, such as itineraries or hotels. Destinations is a separate taxonomy made with Custom Post Type UI, so one post can be an itinerary and also be about Dubai. The post titles are real places, and the article text is sample text that says what a finished post would cover. The theme is Blocksy, and Simply Static exports the site so that GitHub Pages can serve it without a database.' },
    steps: [
      ['28 September 2026', 'Exported the WordPress site as a static copy and kept the demo out of search with a noindex tag on every page.'],
      ['9 November 2026', 'Wrote the README and released the repository under the GPL-3.0 licence.'],
      ['10 November 2026', 'Added a documentation header to the exported pages, wrote a documentation page and converted the uploaded pictures to WebP.'],
      ['8 December 2026', 'Cleaned out placeholder content, replaced the home and group photos and measured the cleaned export with Lighthouse.'],
    ],
    results: [
      ['Lighthouse performance', '75, with a largest contentful paint of 6.6 seconds'],
      ['Lighthouse accessibility and best practices', '96 and 96'],
      ['Weight of the home page', 'About 1.0 MB'],
      ['What the static copy cannot do', 'Search and comments need WordPress and say so when used. The newsletter sign-up and the Advertise form send through Web3Forms instead.'],
      ['What I would do next', 'Find out why the largest paint takes 6.6 seconds on the home page, fix that first and measure again'],
    ],
    source: 'Lighthouse 13.6.0, mobile settings with simulated throttling, median of three local runs on the cleaned export on 8 December 2026; all three runs scored 75. The SEO score is left out because the demo pages carry a noindex tag.',
    gallery: [
      { ...picture('blog-destinations-desktop', 'Top Destinations section of the travel blog with picture cards for Paris, Dubai and Malaysia'), caption: 'Top Destinations, the custom taxonomy shown as picture cards.' },
      { ...picture('blog-destination-dubai-desktop', 'Dubai destination page of the travel blog with its breadcrumb and the first two posts'), caption: 'A destination page for Dubai, with its breadcrumb and posts.' },
      { src: 'gallery/blog-home-phone.webp', width: 780, height: 1688, alt: 'Home page of the travel blog on a phone', caption: 'Home page on a phone.' },
    ],
    links: { live: 'https://evanexanes.github.io/blog-website/', code: 'https://github.com/evanexanes/blog-website' },
  },
  {
    slug: 'ecommerce-website',
    title: 'A WooCommerce store with 30 products and a template for each page type',
    category: 'Websites',
    skills: ['WooCommerce', 'Elementor'],
    opened: 'September 2026',
    role: 'Builder',
    kind: 'Practice shop with sample data, nothing is for sale',
    tools: ['WordPress', 'WooCommerce', 'Elementor (Pro Elements)', 'Hello Elementor', 'Simply Static'],
    address: 'evanexanes.github.io/ecommerce-website',
    hero: picture('shop-home-desktop', 'Home page of the practice shop with a banner of clothing, shoes and bags'),
    summary: 'I built a practice shop in WordPress with WooCommerce: 30 products, 44 variations and Elementor theme-builder templates on the Hello Elementor theme. Brand and product names are sample data, and nothing is for sale.',
    problem: 'A shop is more than a product list. Every page type, from the catalogue to the empty cart, needs its own layout. Choices such as size and colour also multiply what a catalogue has to show. I wanted to learn how those pages fit together using sample data, so no real customer is involved.',
    diagnosis: { heading: 'How the pages are built', text: 'The catalogue lives in WooCommerce. The pages that show it come from Elementor theme-builder templates, so a change to a template changes every page of that type. Size and colour attributes turn 30 products into 44 variations. Hello Elementor is a bare theme, which leaves the layout to those templates, and Simply Static exports the result for GitHub Pages.' },
    steps: [
      ['28 September 2026', 'Exported the WordPress site as a static copy and kept the demo out of search with a noindex tag on every page.'],
      ['10 November 2026', 'Added a documentation header to the exported pages, wrote a documentation page and converted the uploaded pictures to WebP.'],
      ['4 December 2026', 'Removed the phone number and home address from the public copy.'],
      ['8 December 2026', 'Cleaned out placeholder content, fixed phone widths, replaced the first-screen photos and measured the cleaned export with Lighthouse.'],
    ],
    results: [
      ['Lighthouse performance', '59, with a largest contentful paint of 11.7 seconds'],
      ['Lighthouse accessibility and best practices', '83 and 96'],
      ['Weight of the home page', 'About 2.2 MB'],
      ['What the static copy cannot do', 'Cart, checkout, accounts, the product filter and search need WordPress and say so when used. The support form sends through Web3Forms instead.'],
      ['What I would do next', 'Work on the 11.7 second largest paint first, as the worst reading, and then on the accessibility score of 83'],
    ],
    source: 'Lighthouse 13.6.0, mobile settings with simulated throttling, median of three local runs on the cleaned export on 8 December 2026; all three runs scored 59. This is the lowest score of my practice sites. The SEO score is left out because the demo pages carry a noindex tag.',
    gallery: [
      { ...picture('shop-cart-desktop', 'Empty cart page of the practice shop with a large orange cart icon'), caption: 'The empty-cart template.' },
      { ...picture('shop-account-desktop', 'My Account page of the practice shop with login and register forms'), caption: 'The account page with login and register forms.' },
      { ...picture('shop-thankyou-desktop', 'Bottom of a practice shop page with shipping, payment and support notes above a footer with quick links and store timings'), caption: 'Shipping, payment and support notes above the footer, which says the product and brand names are sample data.' },
      { src: 'gallery/shop-home-phone.webp', width: 780, height: 1688, alt: 'Home page of the practice shop on a phone', caption: 'Home page on a phone.' },
    ],
    links: { live: 'https://evanexanes.github.io/ecommerce-website/', code: 'https://github.com/evanexanes/ecommerce-website' },
  },
  {
    slug: 'personal-website',
    title: 'A one-page personal site from June 2025 with a Hire Me popup',
    category: 'Websites',
    skills: ['Elementor', 'Popup forms'],
    opened: 'June 2025',
    role: 'Builder',
    kind: 'My own earlier site, kept as a practice build',
    tools: ['WordPress', 'Elementor', 'OceanWP', 'Popup Maker', 'Contact Form 7'],
    address: 'evanexanes.github.io/personal-website',
    hero: picture('personal-home-desktop', 'Home page of my one-page personal site with a portrait over a laptop photo'),
    summary: 'I built a one-page personal site in Elementor on the OceanWP theme in June 2025, with a Hire Me button that opens a form in a popup. I kept it online as a practice build.',
    problem: 'A visitor who wants to hire someone should not have to leave the page to do it. I wanted one page that says who I am and puts the form one click away. The page also had to work on a phone, where a long form is the part people give up on. It is an early build, so it shows where I started.',
    diagnosis: { heading: 'How the popup works', text: 'Popup Maker opens the form from any Hire Me button on the page. A Contact Form 7 form inside it asks for a name, an email, a business name and the service needed. The visitor stays on the same page the whole time. In the static copy the form sends through Web3Forms instead, because GitHub Pages cannot run WordPress.' },
    steps: [
      ['June 2025', 'Built the one-page site in Elementor on the OceanWP theme, with the Hire Me popup made in Popup Maker.'],
      ['28 September 2026', 'Exported the WordPress site as a static copy and kept the demo out of search with a noindex tag on every page.'],
      ['10 November 2026', 'Added a documentation header to the exported pages and converted the uploaded pictures to WebP.'],
      ['4 December 2026', 'Cleaned up placeholder content, labelled the page as a practice site and removed an embedded Facebook widget, then measured the live demo.'],
      ['9 December 2026', 'Updated the About text to match my current role.'],
    ],
    results: [
      ['Lighthouse performance', '93, with a largest contentful paint of 2.8 seconds'],
      ['Lighthouse accessibility and best practices', '94 and 100'],
      ['Weight of the home page', 'About 0.7 MB'],
      ['What the static copy cannot do', 'Site search needs WordPress and says so when used. The Hire Me form sends through Web3Forms instead of Contact Form 7.'],
      ['Where it stands now', 'A practice build that stays online as a record of June 2025. This portfolio is my current site.'],
    ],
    source: 'Lighthouse 13.6.0, mobile settings with simulated throttling, median of three runs from a laptop on 4 December 2026, after a content clean-up that also removed an embedded Facebook widget. The SEO score is left out because the demo pages carry a noindex tag.',
    gallery: [
      { ...picture('personal-about-desktop', 'About Me section of my personal site with six skill bars and a What I Can Do heading'), caption: 'The About Me section with its skill bars.' },
      { src: 'gallery/personal-home-phone.webp', width: 780, height: 1688, alt: 'Home page of my personal site on a phone', caption: 'Home page on a phone.' },
      { src: 'gallery/personal-popup-phone.webp', width: 780, height: 1688, alt: 'Hire Me popup form on a phone with name, email, business name, service, subject and message fields', caption: 'The Hire Me popup on a phone.' },
    ],
    links: { live: 'https://evanexanes.github.io/personal-website/', code: 'https://github.com/evanexanes/personal-website' },
  },
  {
    slug: 'technical-seo-on-my-portfolio',
    project: 'evanexanes.github.io',
    title: 'Technical SEO on my own portfolio, and the numbers that could not show it',
    category: 'Search',
    skills: ['Technical SEO', 'Structured data'],
    opened: 'September 2026',
    role: 'Solo: planning, build and measurement',
    kind: 'My own portfolio site',
    tools: ['JSON-LD', 'Open Graph', 'XML sitemap', 'robots.txt', 'Lighthouse'],
    address: null,
    hero: picture('portfolio-pagespeed-desktop', 'PageSpeed Insights desktop report for evanexanes.github.io with 100 in all four categories'),
    summary: 'I added canonical tags, social-sharing tags, a sitemap, a robots file and more structured data to my first portfolio build, then counted the tags and measured the live pages with Lighthouse.',
    problem: 'A new site has no history for a search engine to trust, so the page itself has to say what it is. That means its real address, what a shared link should show and who it is about. My first build looked right and scored well, which made it easy to think the work was done. I wanted to see what was missing, and whether a Lighthouse score could show it.',
    diagnosis: { heading: 'What I counted', text: 'When I counted, none of the seven pages in my first build said which address was the real one. None had a sharing preview, and there was no sitemap or robots file at all. So I counted tags and files page by page, before and after, and kept that count apart from the Lighthouse scores. A build check now repeats the count.', link: { to: '/services/search-and-ai-answers', label: 'What the search work covers' } },
    steps: [
      ['28 September 2026', 'Published the first build: a home page, four case studies, About and Contact.'],
      ['28 September 2026', 'Added a canonical tag and Open Graph tags to every page, a sitemap, a robots file and two more JSON-LD blocks.'],
      ['29 September 2026', 'Hosted the fonts on the site itself, and made the map and the booking pop-up load only after a visitor allows them.'],
      ['5 October 2026', 'Measured the live pages with Lighthouse 12. Every page scored 99 or 100 in all four categories.'],
      ['7 October 2026', 'Checked Google: a site: search listed 2 pages of the site and no case study yet, so I resubmitted the sitemap to Search Console.'],
    ],
    results: [
      ['Canonical and Open Graph tags', 'None on the first build’s seven pages; on all 8 of 8 pages of the build live on 5 October'],
      ['Structured data', '2 JSON-LD blocks became 4'],
      ['Lighthouse SEO score', '100 before and after, so the score cannot show any of this work'],
      ['Speed', 'Mobile performance 99 for the first build and 98 after, so it held rather than improved'],
      ['What I would do differently', 'Add the canonical tags, sitemap and structured data in the first build. They cost almost nothing while the pages are being written.'],
    ],
    source: 'Lighthouse 12 on the live pages on 5 October 2026, and a comparison of the first build with the later one on my own computer, median of three runs. There is no field data from real visitors, so I make no claim about rankings or traffic.',
    gallery: [
      { ...picture('portfolio-pagespeed-mobile', 'PageSpeed Insights mobile report for evanexanes.github.io with 100 in all four categories'), caption: 'PageSpeed Insights mobile report for evanexanes.github.io dated 9 December 2026: 100 in all four categories.' },
      { ...picture('portfolio-seo-urls-gate', 'Terminal output of a build check that counts URLs, canonical tags, Open Graph tags, sitemap entries and the robots file'), caption: 'The build check: 50 of 50 URLs present, canonical and Open Graph tags on 15 of 15 built pages, 15 sitemap entries.' },
    ],
    links: { live: 'https://evanexanes.github.io/', code: 'https://github.com/evanexanes/evanexanes.github.io' },
  },
  {
    slug: 'webprog-activity4-bootstrap',
    title: 'My portfolio prototype rebuilt in Bootstrap 5, ten pages with no outside requests',
    category: 'Websites',
    skills: ['Bootstrap 5', 'Accessibility'],
    opened: 'December 2026',
    role: 'Solo',
    kind: 'Course project, Web Programming Activity 4',
    tools: ['Bootstrap 5.3.3', 'HTML', 'CSS', 'JavaScript'],
    address: null,
    hero: picture('bootstrap-portfolio-desktop', 'Home page of the Bootstrap portfolio with a headline, a short introduction and a code panel'),
    summary: 'For Web Programming Activity 4 I rebuilt my portfolio prototype from Figma as ten Bootstrap 5.3.3 pages. They use 16 Bootstrap components, and every asset sits in the repository.',
    problem: 'The activity asked for a Bootstrap build of a design I made in another course. I had to stay exact to the wireframe while leaning on Bootstrap, without writing everything as custom CSS. A component library brings its own spacing, colours and shapes, and each one pulls a page away from the drawing until it is overridden.',
    diagnosis: { heading: 'How it follows the design', text: 'The page structure, copy and design tokens carry over from my USERDES prototype: a 1200 px container, the cream canvas, the denim accent and the Outfit and Inter fonts. Bootstrap supplies the grid, navbar, offcanvas menu, accordion, carousel and forms. A short custom stylesheet overrides its variables. One script file handles the theme switch, the certificate list, the form checks and a map that loads only after consent.' },
    steps: [
      ['4 December 2026', 'Opened the repository for the Bootstrap rebuild.'],
      ['7 December 2026', 'Aligned the layout, tokens, offcanvas drawer, favicon and accessibility with the prototype.'],
      ['7 December 2026', 'Added the GitHub Pages deployment workflow and brought the README up to date.'],
    ],
    results: [
      ['Pages', 'Ten responsive pages'],
      ['Bootstrap components', '16, against a requirement of at least 7'],
      ['Outside requests', 'None for Bootstrap, icons and fonts, because they are bundled in the repository'],
      ['Themes', 'Light and dark, switched through data-bs-theme and remembered by the browser'],
      ['Widths checked', '1440, 1280, 768 and 375 px, with no horizontal overflow'],
    ],
    source: 'Figures are from the README of the repository. The pages carry a noindex tag, so this coursework build never competes with the live portfolio in search.',
    gallery: [
      { ...picture('bootstrap-portfolio-desktop', 'Home page of the Bootstrap portfolio on a desktop screen'), caption: 'Home page on a desktop screen.' },
    ],
    links: { live: null, code: 'https://github.com/evanexanes/webprog-activity4-bootstrap' },
  },
  {
    slug: 'webprog-activity3-term-by-term',
    title: 'A ten-article blog about my second year, laid out with CSS Grid from a 320 px phone up',
    category: 'Websites',
    skills: ['CSS Grid', 'Mobile first'],
    opened: 'November 2026',
    role: 'Solo',
    kind: 'Course project, Web Programming Activity 3',
    tools: ['HTML', 'CSS Grid', 'One menu script', 'Outfit and Inter fonts'],
    address: 'evanexanes.github.io/webprog-activity3-term-by-term',
    hero: picture('term-blog-home-desktop', 'Home page of the Term by Term blog with a headline and a course map'),
    summary: 'For Web Programming Activity 3 I built a 13-page blog with ten articles about my second year of BSIT. The layouts use CSS Grid and start at 320 px.',
    problem: 'The activity asked for CSS Grid layouts that work on a phone. A menu often breaks first on a phone, so I treated the phone menu as a requirement. A blog also needs a reason to be read, so every article starts from work I handed in and says which.',
    diagnosis: { heading: 'How the layout works', text: 'One column on a phone, two at tablet width and the full grid from 960 px. The Home hero uses a 12-column grid, articles use two columns with an aside and the course map uses Grid tiles. Below 640 px the links move into a drawer that traps focus, closes on Escape and returns focus to the button. With JavaScript off, the links stay in the header.' },
    steps: [
      ['8 November 2026', 'Built the blog with its CSS Grid layouts and the phone menu.'],
      ['8 November 2026', 'Smoothed the scrolling, made the header stick and settled on one light theme at every width.'],
      ['9 November 2026', 'Added file headers and comments to every page and the menu script, and wrote the README.'],
    ],
    results: [
      ['Pages', '13: Home, Articles, About and ten article pages'],
      ['Smallest layout', '320 px, with no sideways scrolling, 44 px tap targets and text never under 12 px'],
      ['Scripts', 'One, the phone menu'],
      ['Network requests', 'None for fonts, because Outfit and Inter are bundled'],
      ['Articles', 'Ten, on subjects such as counting a loop twice, database normalisation and a first pull request'],
    ],
    source: 'Figures are from the README and the files of the repository.',
    gallery: [
      { ...picture('term-blog-home-desktop', 'Home page of the Term by Term blog on a desktop screen'), caption: 'Home page on a desktop screen.' },
    ],
    links: { live: 'https://evanexanes.github.io/webprog-activity3-term-by-term/', code: 'https://github.com/evanexanes/webprog-activity3-term-by-term' },
  },
  {
    slug: 'second-brain',
    title: 'My second brain: linked notes that AI agents read before they start work',
    category: 'Automation and AI',
    skills: ['Obsidian', 'AI agents'],
    opened: 'July 2026',
    role: 'Builder and daily user',
    kind: 'My own system, with private notes',
    tools: ['Obsidian', 'Claude Code', 'Antigravity', 'Git', 'Python'],
    address: null,
    hero: picture('second-brain-graph-desktop', 'Obsidian graph view of my notes vault: thousands of dots joined into clusters, with no note names shown'),
    summary: 'I keep my notes in one Obsidian vault of linked Markdown files. AI agents read the notes for a project before they touch it, and write down what they changed when they stop.',
    problem: 'A chat with an AI tool forgets everything when it closes. Without written notes, each new session starts by guessing what was already decided. Notes spread over apps and folders make it worse, because nothing says which file is current. Different kinds of project also have to stay apart, so a school note never lands in the wrong place.',
    diagnosis: { heading: 'How it keeps projects on track', text: 'Each project has one overview note with its goal and open problems. Each working session ends with a handoff note, so the next one starts from the last. One rules file is read first, and repeated jobs are written as short instruction files. Git carries the vault between my two computers, and Python scripts check that links still work and that both machines match.' },
    steps: [
      ['8 July 2026', 'Started the history of the vault in Git.'],
      ['29 August 2026', 'Audited the broken links across the vault and sorted them.'],
      ['4 September 2026', 'Gave committing to one timer, so that two tools stopped writing over each other’s history.'],
      ['13 December 2026', 'Took the graph view pictures on this page.'],
    ],
    results: [
      ['Size', 'Over 2,000 Markdown files linked in one vault'],
      ['Two computers', 'A laptop and a desktop share the vault through Git'],
      ['Checks', 'Scripts report broken links and settings that differ between the computers'],
      ['What still needs me', 'An agent saying a job is done is not proof, so I check the file or run the script before I accept it'],
    ],
    source: 'Counted in the vault on 13 December 2026. The notes are private, so there is no code or live link, and the pictures show no note names.',
    gallery: [
      { ...picture('second-brain-graph-desktop', 'The whole graph view of the vault'), caption: 'The whole vault. Each dot is a file and each line is a link.' },
      { ...picture('second-brain-hub-desktop', 'Close view of the largest cluster in the graph'), caption: 'The largest cluster, where many notes link to one index note.' },
      { ...picture('second-brain-clusters-desktop', 'Close view of several smaller clusters in the graph'), caption: 'Smaller clusters, mostly one per project or subject.' },
    ],
    links: { live: null, code: null },
  },
]

// Look up one case study by the slug in the address.
export const caseStudyForSlug = slug => caseStudies.find(study => study.slug === slug)

// Give the slug of the project a case study belongs to.
export const projectSlugOf = study => study.project || study.slug

// Find the case study that belongs to a project, whether the address uses the project slug or its own.
export const studyForProject = projectSlug => caseStudies.find(study => projectSlugOf(study) === projectSlug)
export const hasCaseStudy = projectSlug => Boolean(studyForProject(projectSlug))

// Give the address of a project's case study, or null when it has none.
export const caseStudyPath = projectSlug => {
  const study = studyForProject(projectSlug)
  return study ? '/work/' + study.slug : null
}

// Pick the studies to show under one: same category first, then the rest in list order.
export const relatedStudies = (slug, count = 3) => {
  const current = caseStudyForSlug(slug)
  const others = caseStudies.filter(study => study.slug !== slug)
  const sameCategory = others.filter(study => current && study.category === current.category)
  const rest = others.filter(study => !sameCategory.includes(study))
  return [...sameCategory, ...rest].slice(0, count)
}
