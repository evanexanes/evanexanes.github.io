/*
Program name : caseStudies.js
Description  : Hold the nine case studies behind the Work cards.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-12

History
Date          Description                       Programmer name
2026-12-12    Initial Implementation            EPPE
2026-12-12    Add the other six case studies    EPPE
2026-12-13    Fix one log sentence              EPPE
2026-12-13    Add second brain, group by type   EPPE
2026-12-13    Group the work by type            EPPE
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
    category: 'Apps and programs',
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
    category: 'Apps and programs',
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
    problem: 'A blog sorted only by category cannot answer what there is to do in Dubai. I wanted every post reachable by the kind of trip and by the place, without mixing the two ideas in one list.',
    diagnosis: { heading: 'How the posts are sorted', text: 'Categories hold the kind of post, such as itineraries or hotels. Destinations is a separate taxonomy made with Custom Post Type UI, so one post can be an itinerary and also be about Dubai. The post titles are real places; the article text is sample text that says what a finished post would cover.' },
    steps: [
      ['28 September 2026', 'Exported the WordPress site as a static copy and kept the demo out of search with a noindex tag on every page.'],
      ['10 November 2026', 'Added a documentation header to the exported pages, wrote a documentation page and converted the uploaded pictures to WebP.'],
      ['8 December 2026', 'Cleaned out placeholder content, replaced the home and group photos and measured the cleaned export with Lighthouse.'],
    ],
    results: [
      ['Lighthouse performance', '75, with a largest contentful paint of 6.6 seconds'],
      ['Lighthouse accessibility and best practices', '96 and 96'],
      ['Weight of the home page', 'About 1.0 MB'],
      ['What the static copy cannot do', 'Search and comments need WordPress and say so when used. The newsletter sign-up and the Advertise form send through Web3Forms instead.'],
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
    problem: 'A shop is more than a product list. Every page type, from the catalogue to the empty cart, needs its own layout. I wanted to learn how those pages fit together using sample data, so no real customer is involved.',
    diagnosis: { heading: 'How the pages are built', text: 'The catalogue lives in WooCommerce. The pages that show it come from Elementor templates, so a change to a template changes every page of that type. Size and colour attributes turn 30 products into 44 variations.' },
    steps: [
      ['28 September 2026', 'Exported the WordPress site as a static copy and kept the demo out of search with a noindex tag on every page.'],
      ['10 November 2026', 'Added a documentation header to the exported pages, wrote a documentation page and converted the uploaded pictures to WebP.'],
      ['8 December 2026', 'Cleaned out placeholder content, fixed phone widths, replaced the first-screen photos and measured the cleaned export with Lighthouse.'],
    ],
    results: [
      ['Lighthouse performance', '59, with a largest contentful paint of 11.7 seconds'],
      ['Lighthouse accessibility and best practices', '83 and 96'],
      ['Weight of the home page', 'About 2.2 MB'],
      ['What the static copy cannot do', 'Cart, checkout, accounts, the product filter and search need WordPress and say so when used. The support form sends through Web3Forms instead.'],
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
    problem: 'A visitor who wants to hire someone should not have to leave the page to do it. I wanted one page that says who I am and puts the form one click away.',
    diagnosis: { heading: 'How the popup works', text: 'Popup Maker opens the form from any Hire Me button on the page. A Contact Form 7 form inside it asks for a name, an email, a business name and the service needed. In the static copy the form sends through Web3Forms instead.' },
    steps: [
      ['June 2025', 'Built the one-page site in Elementor on the OceanWP theme, with the Hire Me popup made in Popup Maker.'],
      ['28 September 2026', 'Exported the WordPress site as a static copy and kept the demo out of search with a noindex tag on every page.'],
      ['4 December 2026', 'Cleaned up placeholder content, labelled the page as a practice site and removed an embedded Facebook widget, then measured the live demo.'],
      ['9 December 2026', 'Updated the About text to match my current role.'],
    ],
    results: [
      ['Lighthouse performance', '93, with a largest contentful paint of 2.8 seconds'],
      ['Lighthouse accessibility and best practices', '94 and 100'],
      ['Weight of the home page', 'About 0.7 MB'],
      ['What the static copy cannot do', 'Site search needs WordPress and says so when used. The Hire Me form sends through Web3Forms instead of Contact Form 7.'],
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
    problem: 'A new site has no history for a search engine to trust, so the page itself has to say what it is. I wanted to see what that takes, and whether a Lighthouse score could show the work.',
    diagnosis: { heading: 'What I counted', text: 'My first build looked right and scored well. When I counted, none of its seven pages said which address was the real one, none had a sharing preview, and there was no sitemap or robots file at all.' },
    steps: [
      ['28 September 2026', 'Added a canonical tag and Open Graph tags to every page, a sitemap, a robots file and two more JSON-LD blocks.'],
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
    problem: 'The activity asked for a Bootstrap build of a design I made in another course. The hard part was staying exact to the wireframe while leaning on Bootstrap instead of writing everything as custom CSS.',
    diagnosis: { heading: 'How it follows the design', text: 'The page structure, copy and design tokens carry over from my USERDES prototype: a 1200 px container, the cream canvas, the denim accent and the Outfit and Inter fonts. Bootstrap supplies the grid, navbar, offcanvas menu, accordion, carousel and forms, and a short custom stylesheet overrides its variables.' },
    steps: [
      ['4 December 2026', 'Opened the repository for the Bootstrap rebuild.'],
      ['7 December 2026', 'Aligned the layout, tokens, offcanvas drawer, favicon and accessibility with the prototype, and added the GitHub Pages deployment workflow.'],
    ],
    results: [
      ['Pages', 'Ten responsive pages'],
      ['Bootstrap components', '16, against a requirement of at least 7'],
      ['Outside requests', 'None for Bootstrap, icons and fonts, because they are bundled in the repository'],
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
    problem: 'The activity asked for CSS Grid layouts that work on a phone. The menu is the part that often breaks first, so I treated the phone menu as a requirement, not an extra.',
    diagnosis: { heading: 'How the layout works', text: 'One column on a phone, two at tablet width and the full grid from 960 px. The Home hero uses a 12-column grid, articles use two columns with an aside, and the course map uses Grid tiles. Below 640 px the links move into a drawer that traps focus, closes on Escape and returns focus to the button. With JavaScript off, the links stay in the header.' },
    steps: [
      ['8 November 2026', 'Built the blog with its CSS Grid layouts, the phone menu, smooth scrolling, a sticky header and one light theme at every width.'],
      ['9 November 2026', 'Added file headers and comments to every page and the menu script, and wrote the README.'],
    ],
    results: [
      ['Pages', '13: Home, Articles, About and ten article pages'],
      ['Smallest layout', '320 px, with no sideways scrolling, 44 px tap targets and text never under 12 px'],
      ['Scripts', 'One, the phone menu'],
      ['Network requests', 'None for fonts, because Outfit and Inter are bundled'],
    ],
    source: 'Figures are from the README of the repository. Every article starts from work I handed in and says which.',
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
    problem: 'A chat with an AI tool forgets everything when it closes. Without written notes, each new session starts by guessing what was already decided.',
    diagnosis: { heading: 'How it keeps projects on track', text: 'Each project has one overview note with its goal and open problems. Each working session ends with a handoff note, so the next one starts from the last. Python scripts check that links still work and that my two computers match.' },
    steps: [
      ['8 July 2026', 'Started the history of the vault in Git.'],
      ['13 December 2026', 'Took the graph view pictures on this page.'],
    ],
    results: [
      ['Size', 'Over 2,000 Markdown files linked in one vault'],
      ['Two computers', 'A laptop and a desktop share the vault through Git'],
      ['Checks', 'Scripts report broken links and settings that differ between the computers'],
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
