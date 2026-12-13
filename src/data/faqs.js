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
2026-12-13    Add the search line questions     EPPE
2026-12-13    Add two search questions          EPPE
2026-12-13    Drop the Sample Fix questions     EPPE
2026-12-13    Keep seven questions per page     EPPE
*/

// Answers come only from facts shown elsewhere on this site. Each question is written once, so pages that share it cannot disagree.
const ask = {
  copy: { q: "Will anything change on my live site before I approve it?", a: "No. All work happens on a separate copy. You open it on your own phone, compare it with the live site and approve it before anything goes live." },
  breaks: { q: "What happens if something breaks after going live?", a: "If something that worked before the Fix stops working within 14 days because of the change, I restore it and repair it within 3 working days at no charge." },
  cost: { q: "What does the Website Fix cost?", a: "USD 600 for up to 10 pages: USD 300 when we agree the written scope and USD 300 at handover. If something in the scope is not done by the agreed day, you do not pay the second half." },
  clients: { q: "Are the results shown here from client work?", a: "No. They come from my own practice sites. The Sample Fix links the code that changed, so you can check it yourself." },
  rankings: { q: "Can you promise top rankings or more enquiries?", a: "No. The work fixes faults in speed, layout, search basics and the contact path. Rankings and enquiries depend on your market and on Google." },
  after: { q: "What happens after I send my website address?", a: "I check speed, phone layout and search basics myself and email the readings within 2 working days, with whether the Fix fits." },
  checkLogins: { q: "Do you need my logins for the free check?", a: "No. I read only what any visitor can see." },
  send: { q: "What do I need to send for the free check?", a: "Your name, email address and website address. I read only what any visitor can see, so there are no logins to share." },
  payment: { q: "How is the payment split?", a: "USD 300 when we agree the written scope and USD 300 at handover, with no retainer." },
  pages: { q: "What counts towards the 10 pages?", a: "Up to 10 standard pages on WordPress, Wix or a template builder. I confirm your page count during the free check, before any scope is agreed." },
  rebuild: { q: "What if my site needs a rebuild instead?", a: "If the free check shows a Fix will not make your site fast and steady, I say so in my reply and send a separate written quote." },
  owe: { q: "Do I owe anything for the site check?", a: "No. The check is free and carries no obligation." },
  zone: { q: "Which time zone are you in?", a: "Manila time, UTC+8, with no daylight saving." },
  unfinished: { q: "What if the work is not finished by the agreed day?", a: "If something in the written scope is not done on the copy by the agreed day, you keep what was done and do not pay the second half." },
  time: { q: "How much of my time does the Fix take?", a: "About 1 to 2 hours across the 14 days, which is an estimate." },
  searchCost: { q: "What does the search work cost?", a: "It is quoted in writing after the free check, because the number of pages and the platform change the work." },
  searchTime: { q: "How long does the search work take?", a: "The date is stated in the written quote, before any work starts." },
  named: { q: "Can you get my business named in AI answers?", a: "No. Each tool decides what it names, and its answers change. I can make sure your pages can be read and that they say plainly what you do and where." },
  searchLogins: { q: "Do you need my logins for the search work?", a: "Not for the free check. The changes need access to your site, which I ask for after you accept the written quote." },
  who: { q: "Who does the search work?", a: "I do, Evan Exanes. I answer your messages myself and write the list of changes myself." },
  understand: { q: "Will I understand what you send me?", a: "That is the aim. The list says in plain words what was wrong, what changed and how to check it, and each reading names the tool it came from." },
}

// Seven questions for every page that has a list, keyed by its address.
export const faqs = {
  '/': [ask.copy, ask.breaks, ask.cost, ask.clients, ask.rankings, ask.checkLogins, ask.after],
  '/services': [ask.copy, ask.send, ask.payment, ask.pages, ask.rebuild, ask.breaks, ask.rankings],
  '/services/free-site-check': [ask.send, ask.after, ask.owe, ask.checkLogins, ask.rebuild, ask.zone, ask.rankings],
  '/services/website-fix': [ask.copy, ask.payment, ask.pages, ask.unfinished, ask.breaks, ask.time, ask.rankings],
  '/services/search-and-ai-answers': [ask.searchCost, ask.searchTime, ask.named, ask.who, ask.understand, ask.searchLogins, ask.rankings],
}
