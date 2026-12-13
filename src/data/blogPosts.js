/*
Program name : blogPosts.js
Description  : Hold the four articles shown on the blog.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-12    Add dates and heading anchors     EPPE
2026-12-12    Record each picture's size        EPPE
2026-12-12    Derive read time from the text    EPPE
2026-12-13    Write four full articles          EPPE
*/

// Every figure comes from a practice site or this portfolio's own builds.
// A section is [heading, ...blocks]: a string is a paragraph, a list is bullets, [text](url) is a link.
const rawPosts = [
  {
    slug: 'why-slow-wordpress-pages-lose-mobile-enquiries', topic: 'Speed and UX', published: '2026-12-10',
    title: 'Why is my WordPress page slow on phones, and what should I check first?',
    summary: 'Check the main picture, the fonts and icons, unused scripts and the first button. Here is what each one did on my own practice site.',
    image: 'blog/speed-report.webp', size: [1280, 720], alt: 'PageSpeed Insights mobile results from my Sample Fix: 78 before and 85 after',
    sections: [
      ['The short answer',
        'Most slow small business pages send a phone more than it needs: a desktop-sized picture, several font files, an icon library and scripts from widgets nobody uses. Measure the page first, cut what it does not use, then measure again with the same tool. On my practice company site that took the mobile page weight from 1,067 KB to 691 KB.'],
      ['Measure before you change anything',
        'Open [PageSpeed Insights](https://developers.google.com/speed/docs/insights/v5/about), paste your address and read the mobile tab. Write down the performance score, the Largest Contentful Paint and the Total Blocking Time, with the date.',
        'The report has two kinds of data, and it helps to know which one you are reading. Lab data is a simulated load that is useful for finding faults. Field data comes from real visitors over the previous 28 days, and a new or small site often has none.',
        'Keep the first reading. Without it you cannot tell whether a change helped, and a single run can swing. For my comparison I took three Lighthouse runs and used the middle one, and I ran PageSpeed Insights once on each version. The two tools do not give the same numbers, so compare a tool only with itself.'],
      ['Find where the waiting happens',
        'A slow page can be slow for different reasons, and each needs a different repair. The server may answer late, files in the head of the page may block drawing, or the main picture may arrive last.',
        'The report helps you tell them apart. A long wait before anything appears points to the server or to files that block drawing. Text that appears quickly followed by a late picture points to the picture. The web.dev guide on [optimizing LCP](https://web.dev/articles/optimize-lcp) walks through each part of that wait.',
        'Write down which one you see before you install anything. A speed plugin added on a guess can hide the real cause and break a menu or a form.'],
      ['Look at the largest thing on the screen',
        'Largest Contentful Paint is the time until the biggest picture or block of text appears. Google calls a value of [2.5 seconds or less good](https://web.dev/articles/lcp), measured at the 75th percentile of real page loads.',
        'On phones the usual cause is a hero picture made for a wide monitor. My practice site carried a 247 KB background photo 2,560 px wide. I replaced it on phones with a 55 KB version 1,024 px wide and told the browser to fetch it early. The web.dev guide on [optimizing LCP](https://web.dev/articles/optimize-lcp) explains why the order of loading matters as much as the file size.',
        'On your own page, open the report, find the element it names as the largest paint, and ask one question: does a phone need a picture this big?'],
      ['Count the fonts and icons',
        'Page builders load fonts and icon sets as separate stylesheets, and each one has to arrive before the text looks right. My practice site loaded a 154 KB icon font to draw four icons, and five font stylesheets covering several alphabets.',
        'I swapped the icon font for four small inline SVG drawings and replaced the five stylesheets with one Latin-only stylesheet that keeps the same font families. Visitors see the same page.',
        'To check yours, look in the report for requests with font or icon in the name. If you use three icons, you do not need a library of hundreds.'],
      ['Remove scripts the page never runs',
        'Plugins often add their scripts to every page, including pages that do not use them. The Lighthouse audit for [unused JavaScript](https://developer.chrome.com/docs/lighthouse/performance/unused-javascript) lists the files where this happens.',
        'On my practice site I removed:',
        ['Widget styles and the lightbox, slider, select and Flickr scripts that no page used', 'An old jQuery helper and the emoji loader', 'jQuery from the top of the page, so it no longer delays the first paint'],
        'Do this on a copy of the site, and click through every page afterwards. A script that looks unused on the home page may run a form on another page.'],
      ['Check that the button still works',
        'A fast page can still lose the enquiry. Before my fix, the only consultation button on the practice site sat 5,246 px down a 5,411 px phone page and linked to #, which goes nowhere.',
        'Open your page on your own phone and try to contact yourself from the first screen. If you have to scroll a long way, or the button does nothing, fix that before you chase another point of speed.'],
      ['Read what did not improve',
        'Not every number moved the right way. On my practice site the Lighthouse median rose from 71 to 81 and the Largest Contentful Paint fell from 5.3 to 3.1 seconds. PageSpeed Insights, in one run each, went from 78 to 85 and from 5.3 to 4.0 seconds.',
        'Lighthouse blocking time rose from 333 ms to 472 ms, and I have not investigated why. PageSpeed Insights read 0 ms both times. The accessibility score stayed at 94, and 4.0 seconds is still slow. Desktop was already fast and barely changed. The full table is in the [Sample Fix](/sample-fix).'],
      ['Keep the page light after the fix',
        'Speed slips back one upload and one plugin at a time. Before you add a picture, resize it to the width it will be shown at and save it in a modern format such as WebP. Before you add a plugin, ask whether the page really needs it and what it loads on every visit.',
        'Then repeat your first measurement once a month, on the same page and with the same tool. A change of a few points between runs is normal. A large jump right after an update is worth tracing while you still remember what changed.'],
      ['What to do with the result',
        'Sort your findings into two groups. Fix first what blocks a visitor: a button that does nothing, a picture that takes seconds, text that does not show. Leave small points for later, even when a report marks them in red.',
        'Your results will differ from mine, because they depend on your theme, plugins and hosting. If you want a second pair of eyes on your report, send me the address for a [free site check](/contact).'],
    ],
  },
  {
    slug: 'why-your-site-shows-no-description-in-google', topic: 'Technical SEO', published: '2026-12-10',
    title: 'Why does Google show the wrong description under my page?',
    summary: 'Google writes snippets from your page text and may use your meta description. Check titles, descriptions, addresses and structured data.',
    image: 'blog/search-report.webp', size: [1280, 720], alt: 'Page titles before and after, from the search basics part of my Sample Fix report',
    sections: [
      ['The short answer',
        'Google builds the text under your link mostly from the words on the page, and may use your meta description when that describes the page better. If your pages have no description, repeated titles or thin text, what appears can look random. Give every page its own title, its own description and clear text near the top.'],
      ['See what Google shows today',
        'Search for your business name, then search for site: followed by your domain. Read each result as a stranger would. Note pages with the same title, pages whose text reads like a menu, and pages you expected to see that are missing.',
        'A site: search is a rough view and can leave pages out. For one page, the [URL Inspection tool](https://support.google.com/webmasters/answer/9012289) in Search Console shows what Google has indexed, and it can test the live address. It is free, but you have to prove that you own the site first.'],
      ['Make sure the page is allowed to appear',
        'If a page is missing from the results, check that you have not told search engines to leave it out. A noindex tag does exactly that: when Google reads it, it [drops the page from search results](https://developers.google.com/search/docs/crawling-indexing/block-indexing).',
        'View the page source and search for noindex. Also look in your settings. WordPress has a box under Settings, Reading that asks search engines not to index the site, and it is easy to leave ticked after building.',
        'Do not use the robots.txt file to hide a page you also mark noindex. Google explains that a crawler blocked by robots.txt never sees the noindex rule, so the address can still show up.'],
      ['Give every page its own title',
        'My practice site began with titles such as About - Corporate Website and Hello world! - Corporate Website. The ending told nobody what the company did. After the fix the home page reads Web design and SEO | Website Services, and each other page names what it holds.',
        'Read your own titles side by side. If two are the same, or one says Home or Untitled, rewrite it. Put what the page is about first and the business name last, because a long title gets cut off.'],
      ['Write a description for each page',
        'None of the seven pages on my practice site had a meta description. All seven have one now.',
        'Google says [snippets are created mainly from page content](https://developers.google.com/search/docs/appearance/snippet) and that it may use the meta description instead. It also advises a different, accurate description for each page. So a description is a suggestion, not a command: Google can still show other text for a particular search.',
        'A useful description answers three things in one or two sentences:',
        ['Who the page is for', 'What they can get or do there', 'One concrete detail, such as a place, a price or a time'],
        'Then check that the first paragraph on the page says the same thing, since that is the other place Google reads.'],
      ['Say it on the page, not only in the tags',
        'Because snippets come mostly from page text, the text matters as much as the tags. Put a plain first paragraph near the top that says what you do, for whom and where. A page that opens with a slogan gives Google little to quote.',
        'Text locked inside a picture cannot be relied on. If your services or prices appear only in a banner graphic, write them as real text too. It helps visitors who use a screen reader and anyone on a slow connection.',
        'Read the page once on your phone and ask whether a stranger could repeat, in one sentence, what you offer. If not, rewrite the opening before you touch the meta tags.'],
      ['Keep one address for each page',
        'The same page can often be reached through more than one address, with and without www, a trailing slash or a tracking code. A canonical tag tells search engines which one you mean. Google treats [redirects and rel=canonical as strong signals](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) and a sitemap entry as a weak one.',
        'Template exports and site moves are where this goes wrong: the tag can still point to a staging domain. View the source of your page, search for canonical and check that it is your real address.'],
      ['Add a sitemap, and know its limits',
        'My practice site had no XML sitemap. The fix added one listing its seven pages.',
        'Do not expect too much from it. Google says a [small site of about 500 pages or fewer may not need a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview) when its pages link to each other well. It does help when pages are new or poorly linked. It never forces Google to index anything.'],
      ['Make structured data match the page',
        'Structured data is a block of code that describes your business or page to machines. I added an Organization block to the practice home page.',
        'The rule that matters most is simple: Google tells you not to [mark up content that visitors cannot see](https://developers.google.com/search/docs/appearance/structured-data/sd-policies), and fake reviews are ruled out. Check yours in the [Rich Results Test](https://search.google.com/test/rich-results). I could not get a result for my demo, because the tool returned an error on both tries, so I report it as not measured.'],
      ['What to do with the result',
        'Fix titles and descriptions first, then canonical addresses, then the sitemap. After a change, Google has to crawl the page again, which can take days or weeks, and no edit guarantees a ranking.',
        'My practice pages are set to noindex because they are a demo, so I cannot show a change in search results for them. If your listing still looks wrong, send me the address for a [free site check](/contact).'],
    ],
  },
  {
    slug: 'how-to-fix-a-live-site-without-downtime', topic: 'Site Fixes', published: '2026-12-10',
    title: 'How do I fix my live WordPress or Wix site without breaking it?',
    summary: 'Back it up, work on a copy, compare before and after readings, and switch only after every link and form works.',
    image: 'blog/phone-report.webp', size: [1280, 720], alt: 'Phone layout and contact path table from my Sample Fix report, before and after',
    sections: [
      ['The short answer',
        'Do not edit the live site while you experiment. Take a full backup, make a separate working copy, write down how the site behaves today, change the copy, compare, and move the changes over only when every page, link and form works. Keep a way to go back.'],
      ['Take a backup you can restore',
        'For WordPress a backup has two halves: the database, which holds your posts, pages and settings, and the files, which hold themes, plugins and uploads. The WordPress handbook explains [how to back up both](https://developer.wordpress.org/advanced-administration/security/backup/). A copy of only one half will not bring the site back.',
        'Wix works differently. Its [Site History](https://support.wix.com/en/article/viewing-and-managing-your-site-history) lists saved and published versions of the site and lets you restore an earlier one. Before you rely on it, check what your installed apps and collected data store separately.',
        'Save the backup somewhere other than the server it came from. A backup you have never opened is a hope, so open it once and check that the files are there.'],
      ['Make a working copy',
        'A working copy is a second version of the site that visitors cannot find. Many hosts offer a staging copy, and you can also copy the site to a subdomain. On Wix you can duplicate the site.',
        'Check two things before you touch it. The copy must not appear in search results, and it must not send real orders or emails to real people. For my practice company site I worked on an exported static copy, with the original frozen at a separate address and every page set to noindex.'],
      ['Decide what the fix includes',
        'Write the list of changes before you start, and say what stays out. On my practice site the work covered speed, phone layout and search basics. It did not cover a new visual design, new pages, new written copy or ongoing monthly care.',
        'A short list protects you in two ways. It stops the job from growing while the copy is open, and it tells you afterwards whether a problem came from your change or from something you never touched.',
        'If you hire someone, ask for that list in writing, along with who holds the logins and the backup. Both should stay in your name.'],
      ['Record how it behaves today',
        'Without a before reading, you cannot prove that a change helped or notice what it broke. Write down:',
        ['A PageSpeed Insights reading for mobile and desktop, with the date', 'Screenshots of each main page on a phone and on a computer', 'A list of every form, button and menu, with where each one should go', 'Any errors the browser console shows'],
        'On my practice site this is how I found that the only consultation button led nowhere and the menu button measured 12 by 18 px.'],
      ['Change one thing at a time',
        'Work in small steps and reload after each one. If something breaks, you will know which change did it. Start with what blocks visitors: broken buttons, forms that send nothing, pages that overflow on a phone. Speed and search basics come next.',
        'Resist redesigning while you repair. A new look and a fix in the same pass make it hard to tell which one caused a problem.'],
      ['Test the copy like a stranger',
        'Open every page on a narrow phone screen and on a wide one. I checked mine from 320 to 1440 px wide with an automated browser and looked for sideways scrolling and console errors.',
        'Then do the things a customer does. Tap every button. Send every form and confirm that the message arrives. Automated checks do not prove delivery: I have not logged a live delivery test of the form on my practice site, so I do not claim that it delivers.'],
      ['Compare before and after',
        'Run the same readings on the copy that you wrote down at the start, with the same tools. Put them side by side, including the ones that got worse.',
        'On my practice site the mobile PageSpeed score went from 78 to 85 in one run each, while the Lighthouse blocking time rose from 333 ms to 472 ms. I report both. A fix that only shows its good numbers leaves you unable to judge it, and the bad number is the one you will want to follow up. The full table is in the [Sample Fix](/sample-fix).',
        'Also click through the pages you did not edit. A shared header, font or script can change them without your noticing.'],
      ['Switch, then watch',
        'Choose a quiet time, move the changes over, and repeat the same tests on the real address. Check the form again, because mail settings often differ between a copy and the live site.',
        'Keep the backup until the site has run for a while. If something that worked before stops working because of your change, restore it first and repair it second. A broken page that is back to its old state costs less than one that stays broken while you search for the cause.'],
      ['What to do with the result',
        'Write down what you changed, when, and what the readings were before and after. The next person, who may be you in six months, will need it.',
        'If you would rather not risk your own site, I fix a copy first and you approve it before anything goes live. See the [Website Fix](/services/website-fix) or ask for a [free site check](/contact).'],
    ],
  },
  {
    slug: 'how-do-i-check-my-website-on-a-phone', topic: 'Phone layout', published: '2026-12-13',
    title: 'How do I check whether my website works on a phone?',
    summary: 'Hold your own phone and try to become a customer: first screen, buttons, menu, sideways scrolling and the contact form.',
    image: 'blog/summary-report.webp', size: [1280, 720], alt: 'Three headline changes from my Sample Fix report: score, largest paint and enquiry path',
    sections: [
      ['The short answer',
        'Open your site on a real phone, not on a narrowed computer window, and try to do what a customer would do. Within the first screen you should see what you offer and one working way to contact you. Then check the menu, the text size, sideways scrolling and the form.'],
      ['Look at the first screen',
        'Close every other tab, open your home page and do not scroll. Ask someone who does not know your business what you sell and what they should do next.',
        'On my practice company site, a 390 by 844 phone screen showed no way to enquire at all. The fix put a Free Consultation button on that first screen and pointed it at the contact page. Before, the same button sat 5,246 px down a 5,411 px page and linked nowhere.'],
      ['Tap every button and link',
        'A button that looks right can still go nowhere. Tap each one and see where you land. Look for links that end in # in the address bar, which usually means nobody set a destination.',
        'Email addresses and phone numbers should open the right app when tapped. On my practice site the header email was plain text, so visitors had to copy it by hand. It is now a tappable link.'],
      ['Check that targets are big enough',
        'Fingers are less precise than a mouse. The accessibility guidance from the W3C sets a [minimum target size of 24 by 24 CSS pixels](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html), with exceptions such as links inside a sentence. Larger is easier.',
        'My practice site had a menu button that measured 12 by 18 px. I made it a 44 by 44 px target. If you find yourself tapping twice, something is too small or too close to its neighbour.'],
      ['Scroll sideways, and read without zooming',
        'Swipe left and right on each page. If the page moves, something is wider than the screen, often a table, a fixed-width picture or a long address.',
        'If the text is tiny until you pinch to zoom, the page may be missing its viewport setting. web.dev explains that pages built for several screens [need the viewport meta tag](https://web.dev/articles/responsive-web-design-basics), or the phone renders them at desktop width and shrinks them.',
        'Automated tools help here. I checked widths from 320 to 1440 px and found no sideways scrolling before or after, which is why I report it as unchanged.'],
      ['Close whatever covers the page',
        'Cookie banners, newsletter pop-ups and chat buttons can hide most of a small screen. Open your site in a private window so that they appear as they would for a new visitor, then try to close each one with your thumb.',
        'Google advises against [dialogs that obstruct the content](https://developers.google.com/search/docs/appearance/avoid-intrusive-interstitials), especially promotional ones. A notice you are required to show should be small enough to read around, with a close button that is easy to tap.',
        'Also check that a floating button does not sit on top of your own contact button or the last line of a form.'],
      ['Try it on mobile data',
        'Your office wifi hides how slow a page is. Turn wifi off, open the site in a private window and count how long it takes before you can read the headline and tap the button.',
        'One walk-through is a feeling, not a measurement, so follow it with [PageSpeed Insights](https://developers.google.com/speed/docs/insights/v5/about) on the mobile tab. On my practice site that test still read 4.0 seconds for the largest paint after the fix, which is slow, and I say so in the [Sample Fix](/sample-fix).'],
      ['Keep the same content on phones',
        'Some themes hide sections on small screens to make the page shorter. Google indexes the mobile version of a site, and advises that the [mobile version has the same content as the desktop one](https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing). If you hide your prices, your service list or your reviews on phones, search engines may not count them either.'],
      ['Send your own form',
        'Fill in the contact form on your phone and send it. Check that the keyboard changes to suit each field, that an error message is readable, and that you get a confirmation. Then check the inbox, including spam.',
        'This is the step most people skip. A form can show a success message while the email never arrives. My practice form has four labelled fields, and I have not logged a live delivery test for it, so treat it as untested.'],
      ['Ask someone else to try',
        'You know where everything is, so your own test flatters the site. Hand your phone to a friend who has never seen it and give them one task, such as finding the price and sending a question.',
        'Watch without helping. Note where they hesitate, what they tap that does nothing and what they ask you. Five minutes of this often finds a problem that no report lists, such as a menu label nobody understands or a price hidden three taps deep.',
        'Ask two or three people if you can, on different phones. When two of them stumble in the same place, fix that place first.'],
      ['What to do with the result',
        'List what failed, and fix it in this order: anything that stops a customer contacting you, then anything that hides or cuts off content, then size and spacing. Test again on a different phone if you can, since screen sizes vary.',
        'Screenshots from your phone make the problems easy to show to whoever maintains the site. If you want me to look, send the address for a [free site check](/contact).'],
    ],
  },
]

// Whole minutes a visitor needs for a post at 200 words a minute, never less than one.
// It counts the headings, paragraphs and list items the page shows, without link addresses.
const readMinutes = post => Math.max(1, Math.ceil(post.sections.flat(2).join(' ').replace(/\]\([^)]*\)/g, '').split(/\s+/).filter(Boolean).length / 200))

// The posts as the site uses them, each with its computed read time.
export const posts = rawPosts.map(post => ({ ...post, minutes: readMinutes(post) }))

// A heading becomes the anchor the contents list links to.
export const sectionId = heading => heading.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

// The other notes, newest first, for the related row under an article.
export const relatedPosts = slug => posts.filter(post => post.slug !== slug)

// Show a stored date the way a reader says it.
export const longDate = iso => new Date(iso + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

export const topics = ['All', ...new Set(posts.map(post => post.topic))]
export const postForPath = path => posts.find(post => path === '/blog/' + post.slug)
