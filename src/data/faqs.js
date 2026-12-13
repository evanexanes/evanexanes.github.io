/*
Program name : faqs.js
Description  : Hold the questions and answers for every page that has them.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Add the offer questions           EPPE
2026-12-10    Keep six on Home and Services     EPPE
2026-12-10    Place questions by page job       EPPE
2026-12-10    Add the Sample Fix questions      EPPE
2026-12-12    Use typographic apostrophes       EPPE
2026-12-13    Tighten two answers               EPPE
2026-12-13    Reword the Fix promise            EPPE
*/

// Answers come only from facts shown elsewhere on this site.
export const faqs = {
  '/sample-fix': [
    { q: "Why did you test on a practice site instead of a client website?", a: "My published client work was bilingual content, not technical speed repairs. Testing on my own practice company site meant I could freeze the original pages at /before/, publish honest before-and-after metrics and show exact commits without claiming results I did not measure." },
    { q: "Why did Lighthouse blocking time rise from 333 ms to 472 ms?", a: "I did not investigate that jump at commit a5bade3. Google PageSpeed Insights recorded 0 ms blocking time before and after, and checking that script behaviour sits second on the next-priorities list." },
    { q: "What happened after commit a5bade3?", a: "A separate content clean-up later replaced the placeholder branding and made-up numbers on the practice site. None of those content changes are included in the Fix-only measurements or screenshots on this page." },
    { q: "Is the work on a live WordPress or Wix site different from this exported demo?", a: "Static pages have no live plugins or database, so this test shows file weight, fonts, layout, search tags and contact links. On your live WordPress, Wix or template site I also back up the full site, test plugins on a separate working copy and run Google’s free tools before and after." },
    { q: "Can I check the change myself?", a: "Yes. The commit with the changes is public on GitHub." },
  ],
  '/contact': [
    { q: "What happens after I send my website address?", a: "I check speed, phone layout and search basics myself and email the readings within 2 working days, with whether the Fix fits." },
    { q: "Do I owe anything for the site check?", a: "No. The check is free and carries no obligation." },
    { q: "Do you need my logins?", a: "No. I read only what any visitor can see." },
    { q: "What if the form does not send?", a: "Your text stays in the boxes, and you can email me at exanesevan@gmail.com instead." },
    { q: "Which time zone are you in?", a: "Manila time, UTC+8, with no daylight saving." },
  ],
  '/services': [
    { q: "What do I need to send for the free check?", a: "Your name, email address and website address. I read only what any visitor can see, so there are no logins to share." },
    { q: "How is the payment split?", a: "USD 300 when we agree the written scope and USD 300 at handover, with no retainer." },
    { q: "What counts towards the 10 pages?", a: "Up to 10 standard pages on WordPress, Wix or a template builder. I confirm your page count during the free check, before any scope is agreed." },
    { q: "What if my site needs a rebuild instead?", a: "If the free check shows a Fix will not make your site fast and steady, I say so in my reply and send a separate written quote." },
    { q: "Can you promise top rankings or more enquiries?", a: "No. The work fixes faults in speed, layout, search basics and the contact path. Rankings and enquiries depend on your market and on Google." },
    { q: "What happens if something breaks after going live?", a: "If something that worked before the Fix stops working within 14 days because of the change, I restore it and repair it within 3 working days at no charge." },
  ],
}
