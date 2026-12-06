/*
Program name : social-preview.mjs
Description  : Draws the 1200 x 630 denim link-preview picture and saves it as a PNG.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-06

History
Date          Description                       Programmer name
2026-12-06    Initial Implementation            EPPE
2026-12-06    Balance the headline lines        EPPE
2026-12-07    Squash for launch                 EPPE
*/

import { readFileSync, writeFileSync } from 'node:fs';
import puppeteer from 'puppeteer-core';
import { homeCopy } from '../src/data/homeCopy.js';

const OUT = 'public/assets/social-preview.png';
const CHROME = process.env.CHROME_PATH || '/home/evanx/.local/bin/google-chrome';

/* Reads a font file and returns it as a base64 data address, so the page needs no network. */
const fontData = (file) => `data:font/woff2;base64,${readFileSync(`public/assets/fonts/${file}`).toString('base64')}`;

/* Builds the picture's HTML: denim band, byline, headline, price line and address. Words come from homeCopy. */
function pictureHtml() {
  const { byline, h1, fud } = homeCopy.hero;
  const price = fud.split('. ')[0];
  return `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><style>
@font-face { font-family: Outfit; font-weight: 600; src: url(${fontData('outfit-latin.woff2')}) format('woff2'); }
@font-face { font-family: Inter; font-weight: 400 700; src: url(${fontData('inter-latin.woff2')}) format('woff2'); }
* { box-sizing: border-box; margin: 0; }
body { width: 1200px; height: 630px; background: linear-gradient(120deg, #243B61 0%, #3B5F99 55%, #4A70A9 100%); color: #FFFFFF; font-family: Inter, sans-serif; position: relative; overflow: hidden; }
.byline { position: absolute; left: 80px; top: 64px; font-size: 30px; font-weight: 500; color: #EFECE3; }
h1 { position: absolute; left: 80px; top: 150px; width: 960px; font-family: Outfit, sans-serif; font-weight: 600; font-size: 92px; line-height: 1.08; text-wrap: balance; }
.rule { position: absolute; left: 80px; right: 80px; bottom: 150px; border-top: 2px solid rgba(255,255,255,0.35); }
.price { position: absolute; left: 80px; bottom: 84px; font-size: 34px; font-weight: 600; }
.url { position: absolute; right: 80px; bottom: 88px; font-size: 28px; color: #EFECE3; }
</style></head><body>
<p class="byline">${byline}</p>
<h1>${h1}</h1>
<div class="rule"></div>
<p class="price">${price}</p>
<p class="url">evanexanes.github.io</p>
</body></html>`;
}

/* Opens the page in headless Chrome at 1200 x 630 and writes the screenshot. */
async function main() {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--no-sandbox'] });
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
    await page.setContent(pictureHtml(), { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    writeFileSync(OUT, await page.screenshot({ type: 'png', clip: { x: 0, y: 0, width: 1200, height: 630 } }));
  } finally {
    await browser.close();
  }
  console.log(`wrote ${OUT}`);
}

main();
