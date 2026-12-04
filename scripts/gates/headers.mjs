/*
Program name : headers.mjs
Description  : Gate 9: checks the rule 10a header on every hand-written source file.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-22

History
Date          Description                       Programmer name
2026-11-22    Initial Implementation            EPPE
2026-12-04    Cover .jsx and default exports    EPPE
*/

import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { basename } from 'node:path';
import { fileURLToPath } from 'node:url';

/* The header fields, in order, as [key, label]. */
const FIELDS = [
  ['programName', 'Program name'],
  ['description', 'Description'],
  ['author', 'Author'],
  ['dateCompiled', 'Date Compiled'],
];
/* The only author a header may name. */
const AUTHOR = 'Exanes, Evan Prens';
/* The only programmer a history row may credit. */
const PROGRAMMER = 'EPPE';
/* Words that would credit a model or an AI tool, matched as whole words in any case. */
const FORBIDDEN = ['Claude', 'Anthropic', 'Gemini', 'GPT', 'Copilot', 'AI'];
/* A history row: the date, the description and the programmer, two or more spaces apart. */
const ROW = /^(\d{4}-\d{2}-\d{2})\s{2,}(.+?)\s{2,}(\S+)$/;
/* The longest description a history row may carry. */
const MAX_ROW = 32;

/* True for the files this gate covers: hand-written source by extension, plus
   .gitignore and robots.txt. Generated fragments, builds and type stubs are left out. */
export function inScope(path) {
  if (/^(src\/content\/ported|dist|\.astro|node_modules)\//.test(path)) return false;
  const name = basename(path);
  if (name === '.gitignore' || name === 'robots.txt') return true;
  if (name.endsWith('.d.ts')) return false;
  return /\.(astro|js|jsx|mjs|cjs|ts|css|yml|yaml)$/.test(name);
}

/* True for the script files whose functions must each carry a comment. */
export function checksFunctions(path) {
  return /\.(astro|js|jsx|mjs|cjs|ts)$/.test(path);
}

/* True for files whose comments start with "#": YAML, .gitignore and robots.txt. */
function usesHashComments(path) {
  const name = basename(path);
  return /\.(yml|yaml)$/.test(name) || name === '.gitignore' || name === 'robots.txt';
}

/* Returns the header's lines without their comment marks, or null when the file
   does not open with a header. In .astro files the header sits inside the --- fence. */
function headerLines(source, path) {
  let text = source.replace(/^﻿/, '');
  if (path.endsWith('.astro')) {
    const fence = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text);
    if (!fence) return null;
    text = fence[1];
  }
  if (usesHashComments(path)) {
    const lines = [];
    for (const line of text.split(/\r?\n/)) {
      if (!line.startsWith('#')) break;
      lines.push(line.replace(/^# ?/, ''));
    }
    return lines.length ? lines : null;
  }
  const block = /^\s*\/\*([\s\S]*?)\*\//.exec(text);
  return block ? block[1].split(/\r?\n/) : null;
}

/* Reads a file's header into its fields and history rows, or returns null when it has none. */
export function parseHeader(source, path) {
  const lines = headerLines(source, path);
  if (!lines) return null;
  const header = { programName: null, description: null, author: null, dateCompiled: null, history: [] };
  for (const raw of lines) {
    const line = raw.trim();
    const field = FIELDS.find(([, label]) => new RegExp(`^${label}\\s*:`).test(line));
    if (field) {
      header[field[0]] = line.replace(new RegExp(`^${field[1]}\\s*:\\s*`), '');
      continue;
    }
    const row = ROW.exec(line);
    if (row) header.history.push({ date: row[1], description: row[2], programmer: row[3] });
  }
  return header;
}

/* Lists every problem with the header of the file at `path`; an empty list means it
   passes. `lastCommitDate` is the day of the file's last commit, when it has one. */
export function checkHeader(path, source, lastCommitDate) {
  const header = parseHeader(source, path);
  if (!header) return [`${path}: no rule 10a header at the top of the file`];
  const problems = [];
  const name = basename(path);

  // The four fields, each present and in the agreed form.
  for (const [key, label] of FIELDS) {
    if (!header[key]) problems.push(`${path}: the header has no ${label}`);
  }
  if (header.programName && header.programName !== name) {
    problems.push(`${path}: Program name is "${header.programName}", not "${name}"`);
  }
  if (header.author && header.author !== AUTHOR) problems.push(`${path}: Author must be "${AUTHOR}"`);
  if (header.dateCompiled && !/^\d{4}-\d{2}-\d{2}$/.test(header.dateCompiled)) {
    problems.push(`${path}: Date Compiled must be YYYY-MM-DD`);
  }

  // The history table: Initial Implementation first, short rows, EPPE only, kept up to date.
  if (!header.history.length) {
    problems.push(`${path}: the header has no history rows`);
  } else {
    if (header.history[0].description !== 'Initial Implementation') {
      problems.push(`${path}: the first history row must be "Initial Implementation"`);
    }
    for (const row of header.history) {
      if (row.description.length > MAX_ROW) {
        problems.push(`${path}: history row "${row.description}" is over ${MAX_ROW} characters`);
      }
      if (row.programmer !== PROGRAMMER) {
        problems.push(`${path}: history row "${row.description}" must credit ${PROGRAMMER}`);
      }
    }
    const newest = header.history.map((row) => row.date).sort().at(-1);
    if (lastCommitDate && newest < lastCommitDate) {
      problems.push(`${path}: the newest history row is ${newest}, older than the last commit on ${lastCommitDate}; add a row`);
    }
  }

  // No credit to a model or an AI tool anywhere in the header.
  const credit = new RegExp(`\\b(${FORBIDDEN.join('|')})\\b`, 'i').exec(headerLines(source, path).join('\n'));
  if (credit) problems.push(`${path}: the header names ${credit[1]}; credit ${PROGRAMMER} only`);
  return problems;
}

/* Lists every top-level function declaration, or arrow function bound with const at
   the start of a line, whose previous non-blank line is not a comment. */
export function checkFunctionComments(source) {
  const lines = source.split(/\r?\n/);
  const problems = [];
  lines.forEach((line, i) => {
    const found = /^(?:export\s+(?:default\s+)?)?(?:async\s+)?function\s*\*?\s*([\w$]+)/.exec(line)
      ?? /^(?:export\s+)?const\s+([\w$]+)\s*=\s*(?:async\s*)?(?:\([^)]*\)|[\w$]+)\s*=>/.exec(line);
    if (!found) return;
    let j = i - 1;
    while (j >= 0 && !lines[j].trim()) j -= 1;
    const previous = j >= 0 ? lines[j].trim() : '';
    if (!/^(\/\/|\/\*|\*)|\*\/$/.test(previous)) problems.push(`line ${i + 1}: ${found[1]} has no comment above it`);
  });
  return problems;
}

/* The files git knows about, tracked or new and not ignored, that this gate covers. */
function filesInScope() {
  const out = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard'], { encoding: 'utf8' });
  return [...new Set(out.split('\n').filter(Boolean))].filter(inScope).filter((path) => existsSync(path)).sort();
}

/* The day of a file's last commit as YYYY-MM-DD, or undefined before its first commit. */
function lastCommitDay(path) {
  const out = execFileSync('git', ['log', '-1', '--format=%cs', '--', path], { encoding: 'utf8' }).trim();
  return out || undefined;
}

/* Checks every file in scope, prints each problem, and exits 1 when any file fails. */
function main() {
  const files = filesInScope();
  let failed = 0;
  for (const path of files) {
    const source = readFileSync(path, 'utf8');
    const problems = checkHeader(path, source, lastCommitDay(path));
    if (checksFunctions(path)) {
      problems.push(...checkFunctionComments(source).map((p) => `${path}: ${p}`));
    }
    if (problems.length) {
      failed += 1;
      for (const p of problems) console.log(`FAIL ${p}`);
    }
  }
  console.log(`headers: ${files.length} checked, ${failed} failed`);
  process.exitCode = failed ? 1 : 0;
}

/* Runs the gate only when this file is the command, never when a test imports it. */
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) main();
