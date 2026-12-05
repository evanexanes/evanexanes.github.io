/*
Program name : headers.test.mjs
Description  : Unit tests for the source-file header gate (gate 9).
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-22

History
Date          Description                       Programmer name
2026-11-22    Initial Implementation            EPPE
2026-12-05    Cover .jsx files                  EPPE
*/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { inScope, checksFunctions, parseHeader, checkHeader, checkFunctionComments } from '../../scripts/gates/headers.mjs';

const first = '2026-11-23    Initial Implementation            EPPE';
/* Builds a source file whose header names `name` and carries `rows`. */
const block = (name, rows = [first]) => `/*
Program name : ${name}
Description  : Builds the sitemap.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-23

History
Date          Description                       Programmer name
${rows.join('\n')}
*/
export const x = 1;
`;

test('accepts the template', () => {
  assert.deepEqual(checkHeader('src/site/sitemap.mjs', block('sitemap.mjs')), []);
  assert.equal(parseHeader(block('sitemap.mjs'), 'src/site/sitemap.mjs').author, 'Exanes, Evan Prens');
});
test('program name must match the file name', () => {
  assert.match(checkHeader('src/a.mjs', block('b.mjs')).join(), /Program name/);
});
test('the first row is Initial Implementation', () => {
  assert.match(checkHeader('src/a.mjs', block('a.mjs', ['2026-11-23    Add sitemap              EPPE'])).join(), /Initial Implementation/);
});
test('a row over 32 characters fails', () => {
  assert.match(checkHeader('src/a.mjs', block('a.mjs', [first, `2026-11-24    ${'x'.repeat(33)}  EPPE`])).join(), /32/);
});
test('no model or AI credit in the header', () => {
  assert.match(checkHeader('src/a.mjs', block('a.mjs', [first, '2026-11-24    Written by Claude          EPPE'])).join(), /Claude/);
});
test('.astro: the header sits inside the frontmatter fence', () => {
  assert.deepEqual(checkHeader('src/pages/index.astro', `---\n${block('index.astro')}---\n<p>x</p>\n`), []);
});
test('.yml: hash lines', () => {
  const yml = ['# Program name : site.yml', '# Description  : Builds and checks the site.', '# Author       : Exanes, Evan Prens',
    '# Date Compiled: 2026-11-23', '#', '# History', '# Date          Description                       Programmer name',
    `# ${first}`, 'name: site'].join('\n');
  assert.deepEqual(checkHeader('.github/workflows/site.yml', yml), []);
});
test('a newest row older than the last commit fails', () => {
  assert.match(checkHeader('src/a.mjs', block('a.mjs'), '2026-12-01').join(), /history/i);
});
test('a function without a comment is reported', () => {
  assert.match(checkFunctionComments('export function bare() {}\n').join(), /bare/);
  assert.deepEqual(checkFunctionComments('/* Says hi. */\nexport function hi() {}\n'), []);
});
test('.jsx is in scope and gets the function-comment check', () => {
  assert.equal(inScope('src/components/Navbar.jsx'), true);
  assert.equal(checksFunctions('src/components/Navbar.jsx'), true);
  assert.equal(checksFunctions('src/styles/tokens.css'), false);
});
test('a .jsx file with no header fails', () => {
  assert.match(checkHeader('src/components/Hero.jsx', 'export const x = 1;\n').join(), /no rule 10a header/);
});
test('an exported default component without a comment is reported', () => {
  assert.match(checkFunctionComments('export default function Hero() {}\n').join(), /Hero/);
  assert.match(checkFunctionComments('export default async function Repos() {}\n').join(), /Repos/);
  assert.deepEqual(checkFunctionComments('/* The hero. */\nexport default function Hero() {}\n'), []);
});
