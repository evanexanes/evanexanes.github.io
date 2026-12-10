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
*/

// Answers come only from facts shown elsewhere on this site.
export const faqs = {
  '/services': [
    { q: "What do I need to send for the free check?", a: "Your name, email address and website address. I read only what any visitor can see, so there are no logins to share." },
    { q: "How is the payment split?", a: "USD 300 when we agree the written scope and USD 300 at handover, with no retainer." },
    { q: "What counts towards the 10 pages?", a: "Up to 10 standard pages on WordPress, Wix or a template builder. I confirm your page count during the free check, before any scope is agreed." },
    { q: "What if my site needs a rebuild instead?", a: "If the free check shows a Fix will not make your site fast and steady, I say so in my reply and send a separate written quote." },
    { q: "Can you promise top rankings or more enquiries?", a: "No. The work removes speed, layout, search-basics and contact-path faults. Rankings and enquiries depend on your market and on Google." },
    { q: "What happens if something breaks after going live?", a: "If something that worked on your backup stops working within 14 days because of the Fix, I restore it and repair it within 3 working days at no charge." },
  ],
  '/': [
    { q: "What do I need to send for the free check?", a: "Your name, email address and website address. I read only what any visitor can see, so there are no logins to share." },
    { q: "Can you promise more enquiries or a top Google ranking?", a: "No. The Fix removes what stops visitors from enquiring: slow loading, broken phone layouts, weak search basics and a missing way to get in touch. Rankings and enquiry numbers depend on your market and on Google, so I promise neither." },
    { q: "Will my site break while you work on it?", a: "Nothing is edited on your live site. I take a full backup on day 1, test every change on a separate working copy, and put it live only after you approve it." },
    { q: "What does it cost, and what if the work is not finished?", a: "The Website Fix is USD 600 for up to 10 pages, with no retainer: USD 300 when we agree the written scope and USD 300 at handover. If something in the scope is not done by the agreed day, you keep what was done and do not pay the second half." },
    { q: "How much of my time does this take?", a: "About 1 to 2 hours across the 14 days, which is an estimate: sharing access, reading the day-7 note, checking the copy and going through the final readings." },
    { q: "Are you a student or working?", a: "Both. I study BSIT at Asia Pacific College (class of 2029) and work evenings in junior web and digital support." },
  ],
}
