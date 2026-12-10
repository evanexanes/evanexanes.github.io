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
*/

// Answers come only from facts shown elsewhere on this site.
export const faqs = {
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
    { q: "Can you promise top rankings or more enquiries?", a: "No. The work removes speed, layout, search-basics and contact-path faults. Rankings and enquiries depend on your market and on Google." },
    { q: "What happens if something breaks after going live?", a: "If something that worked on your backup stops working within 14 days because of the Fix, I restore it and repair it within 3 working days at no charge." },
  ],
}
