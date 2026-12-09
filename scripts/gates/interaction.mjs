/*
Program name : interaction.mjs
Description  : Gate 5 extra: drives the menu, theme button and keyboard on every page with storage blocked.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-06

History
Date          Description                       Programmer name
2026-12-06    Initial Implementation            EPPE
2026-12-07    Squash for launch                 EPPE
2026-12-10    Add no-JavaScript phone path      EPPE
2026-12-10    Add FAQ and jump-link paths       EPPE
2026-12-10    Check About code wrap 390/1440    EPPE
*/

import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';
import { serve, listPages } from './matrix.mjs';
import { navLinks } from '../../src/data/navLinks.js';

/* The browser to drive; CHROME_PATH overrides it. */
const CHROME = process.env.CHROME_PATH || '/home/evanx/.local/bin/google-chrome';

/* Blocks localStorage and sessionStorage before any page script runs, as private mode can. */
const BLOCK_STORAGE = () => {
  for (const name of ['localStorage', 'sessionStorage']) {
    Object.defineProperty(window, name, {
      get() {
        throw new DOMException('blocked', 'SecurityError');
      },
    });
  }
};

/* Waits until the Navbar island has hydrated, which is when the menu button answers a tap. */
async function waitForMenu(tab, selector = 'header button[aria-expanded]') {
  await tab.waitForSelector(selector, { visible: true, timeout: 5000 });
}

/* Returns the theme currently set on the document. */
const themeOf = (tab) => tab.evaluate(() => document.documentElement.dataset.theme);

/* Phone path: tap Menu, focus lands in the menu, theme button flips the theme, Escape returns focus. */
async function phonePath(browser, origin, page) {
  const problems = [];
  const tab = await browser.newPage();
  await tab.setViewport({ width: 390, height: 844, hasTouch: true, isMobile: true });
  await tab.evaluateOnNewDocument(BLOCK_STORAGE);
  tab.on('pageerror', (e) => problems.push(`page error: ${e.message}`));
  await tab.goto(`${origin}/${page}?theme=light`, { waitUntil: 'networkidle0' });
  await waitForMenu(tab);
  await tab.touchscreen.tap(...(await centre(tab, 'header button[aria-expanded]')));
  await tab.waitForFunction(() => document.querySelector('header button[aria-expanded]').getAttribute('aria-expanded') === 'true', { timeout: 3000 });
  const inMenu = await tab.evaluate(() => !!document.activeElement?.closest('header nav') && document.activeElement.tagName === 'A');
  if (!inMenu) problems.push('phone: focus is not on a menu link after the menu opens');
  const toggleSel = 'header nav button[aria-pressed]';
  await tab.touchscreen.tap(...(await centre(tab, toggleSel)));
  await tab.waitForFunction(() => document.documentElement.dataset.theme === 'dark', { timeout: 3000 }).catch(() => {});
  if ((await themeOf(tab)) !== 'dark') problems.push('phone: theme button did not switch to dark with storage blocked');
  await tab.keyboard.press('Escape');
  const back = await tab.evaluate(() => document.activeElement === document.querySelector('header button[aria-expanded]'));
  if (!back) problems.push('phone: Escape did not return focus to the Menu button');
  if (page === '06-about.html') problems.push(...(await checkCodeWrap(tab, 390)));
  await tab.close();
  return problems;
}

/* No-JavaScript phone path: at 390 px every header link is visible and has a tappable size. */
async function nojsPath(browser, origin, page) {
  const problems = [];
  const tab = await browser.newPage();
  await tab.setJavaScriptEnabled(false);
  await tab.setViewport({ width: 390, height: 844, hasTouch: true, isMobile: true });
  await tab.goto(`${origin}/${page}?theme=light`, { waitUntil: 'load' });
  const seen = await tab.evaluate(() =>
    [...document.querySelectorAll('header nav a')].map((a) => {
      const box = a.getBoundingClientRect();
      return { href: a.getAttribute('href'), w: box.width, h: box.height };
    }),
  );
  for (const link of navLinks) {
    const hit = seen.find((s) => s.href === link.href);
    if (!hit) problems.push(`nojs: no visible header link to ${link.href}`);
    else if (hit.w < 44 || hit.h < 44) problems.push(`nojs: ${link.href} is ${hit.w}x${hit.h}, under 44 px`);
  }
  await tab.close();
  return problems;
}

/* Desktop path: Tab reaches the nav links in order and the theme button flips the theme both ways. */
async function desktopPath(browser, origin, page) {
  const problems = [];
  const tab = await browser.newPage();
  await tab.setViewport({ width: 1280, height: 800 });
  await tab.evaluateOnNewDocument(BLOCK_STORAGE);
  tab.on('pageerror', (e) => problems.push(`page error: ${e.message}`));
  await tab.goto(`${origin}/${page}?theme=light`, { waitUntil: 'networkidle0' });
  await waitForMenu(tab, 'header nav button[aria-pressed]');
  const visited = [];
  for (let i = 0; i < 12; i += 1) {
    await tab.keyboard.press('Tab');
    visited.push(await tab.evaluate(() => {
      const el = document.activeElement;
      return `${el.tagName}:${el.closest('nav') ? 'nav' : el.closest('header') ? 'header' : 'other'}`;
    }));
  }
  const firstNav = visited.indexOf('A:nav');
  const lastHeader = Math.max(...visited.map((v, i) => (v.endsWith(':nav') || v.endsWith(':header') ? i : -1)));
  if (firstNav < 0) problems.push('desktop: Tab never reached a navigation link');
  if (firstNav >= 0 && firstNav > lastHeader) problems.push('desktop: header order is wrong');
  const toggleSel = 'header nav button[aria-pressed]';
  await tab.click(toggleSel);
  await tab.waitForFunction(() => document.documentElement.dataset.theme === 'dark', { timeout: 3000 }).catch(() => {});
  if ((await themeOf(tab)) !== 'dark') problems.push('desktop: theme button did not switch to dark');
  await tab.click(toggleSel);
  await tab.waitForFunction(() => document.documentElement.dataset.theme === 'light', { timeout: 3000 }).catch(() => {});
  if ((await themeOf(tab)) !== 'light') problems.push('desktop: theme button did not switch back to light');
  if (page === '06-about.html') {
    await tab.setViewport({ width: 1440, height: 900 });
    problems.push(...(await checkCodeWrap(tab, 1440)));
  }
  await tab.close();
  return problems;
}

/* Checks that the MotoPulse code block wraps cleanly inside its card without horizontal scrolling. */
async function checkCodeWrap(tab, width) {
  return tab.evaluate((w) => {
    const pre = document.querySelector('#story pre');
    if (!pre) return [`code-wrap(${w}): missing #story pre`];
    const out = [];
    const cs = getComputedStyle(pre);
    if (cs.whiteSpace !== 'pre-wrap') out.push(`code-wrap(${w}): white-space is ${cs.whiteSpace}`);
    if (pre.scrollWidth !== pre.clientWidth) out.push(`code-wrap(${w}): scrollWidth ${pre.scrollWidth} !== clientWidth ${pre.clientWidth}`);
    return out;
  }, width);
}

/* FAQ path: where a page has #faq, opening a second answer closes the first (real Chrome, native name grouping). */
async function faqPath(browser, origin, page) {
  const problems = [];
  const tab = await browser.newPage();
  await tab.setViewport({ width: 1280, height: 800 });
  await tab.goto(`${origin}/${page}?theme=light`, { waitUntil: 'load' });
  const count = await tab.evaluate(() => document.querySelectorAll('#faq details[name="faq"]').length);
  if (count >= 2) {
    const open = await tab.evaluate(() => {
      const items = [...document.querySelectorAll('#faq details[name="faq"]')];
      items.forEach((d) => { d.open = false; });
      items[0].open = true;
      items[1].open = true;
      return items.map((d) => d.open);
    });
    if (open[0] || !open[1]) problems.push(`faq: opening the second answer left open = ${open.join(',')}`);
  }
  await tab.close();
  return problems;
}

/* Jump path: a contents or in-page link leaves its target heading at least 64 px below the top, clear of the header. */
async function jumpPath(browser, origin, page) {
  const problems = [];
  const tab = await browser.newPage();
  await tab.setViewport({ width: 1280, height: 800 });
  await tab.goto(`${origin}/${page}?theme=light`, { waitUntil: 'load' });
  const targets = await tab.evaluate(() => [...document.querySelectorAll('main a[href^="#"]')]
    .map((a) => a.getAttribute('href').slice(1)).filter((id) => id && document.getElementById(id)));
  for (const id of [...new Set(targets)].slice(0, 3)) {
    await tab.evaluate((target) => document.querySelector(`main a[href="#${target}"]`).click(), id);
    await new Promise((r) => setTimeout(r, 150));
    const top = await tab.evaluate((target) => document.getElementById(target).getBoundingClientRect().top, id);
    const room = await tab.evaluate(() => document.documentElement.scrollHeight - innerHeight - scrollY);
    if (top < 64 && room > 1) problems.push(`jump: #${id} sits ${Math.round(top)} px from the top, under the header`);
  }
  await tab.close();
  return problems;
}

/* Returns the centre point of the first element matching a selector. */
async function centre(tab, selector) {
  const box = await (await tab.$(selector)).boundingBox();
  return [box.x + box.width / 2, box.y + box.height / 2];
}

/* Runs every path on every page and returns { total, problems }. */
export async function run({ dist }) {
  const { server, origin } = await serve(dist);
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true });
  const problems = [];
  let total = 0;
  try {
    for (const page of listPages(dist)) {
      for (const [name, path] of [['phone', phonePath], ['desktop', desktopPath], ['nojs', nojsPath], ['faq', faqPath], ['jump', jumpPath]]) {
        total += 1;
        try {
          for (const text of await path(browser, origin, page)) problems.push(`${page}|${name}: ${text}`);
        } catch (error) {
          problems.push(`${page}|${name}: ${error.message}`);
        }
      }
    }
  } finally {
    await browser.close();
    server.close();
  }
  return { total, problems };
}

/* Entry point: prints the digest and sets the exit code. */
async function main() {
  const dist = process.argv[process.argv.indexOf('--dist') + 1] || 'dist';
  const { total, problems } = await run({ dist });
  console.log(`interaction: ${total} runs, ${problems.length} problem(s)`);
  for (const text of problems.slice(0, 40)) console.log(`  ${text}`);
  process.exit(problems.length ? 1 : 0);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
