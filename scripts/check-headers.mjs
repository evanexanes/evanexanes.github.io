/*
Program name : check-headers.mjs
Description  : Validate authorship and revision history in source files.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

// Read the leading comment using the file's native delimiters.
export function extractHeader(text, fileName) {
  if (fileName.endsWith('.html')) return text.match(/^\s*<!doctype html>\s*<!--([\s\S]*?)-->/i)?.[1] ?? null
  if (/\.ya?ml$/.test(fileName)) {
    const block = text.match(/^(?:#[^\n]*(?:\n|$))+/)?.[0]
    return block?.replace(/^# ?/gm, '') ?? null
  }
  return text.match(/^\s*\/\*([\s\S]*?)\*\//)?.[1] ?? null
}

// Report invalid fields and changes from the required history format.
export function checkHeader(text, fileName) {
  const header = extractHeader(text, fileName)
  if (header === null) return ['missing header']
  const errors = []
  const program = header.match(/^Program name[ \t]*:[ \t]*(\S.*)$/m)?.[1]?.trim()
  if (!program) errors.push('missing Program name')
  else if (program !== path.basename(fileName)) errors.push('program name is not ' + path.basename(fileName))
  if (!/^Description[ \t]*:[ \t]*\S.+/m.test(header)) errors.push('missing Description')
  if (!/^Author[ \t]*:[ \t]*Exanes, Evan Prens[ \t]*$/m.test(header)) errors.push('missing Author: Exanes, Evan Prens')
  if (!/^Date Compiled[ \t]*:[ \t]*\d{4}-\d{2}-\d{2}[ \t]*$/m.test(header)) errors.push('missing Date Compiled')
  if (/\b(claude|anthropic|gemini|chatgpt|openai|copilot|ai)\b/i.test(header)) errors.push('header names an AI tool')

  // Parse only rows below the history column headings.
  const history = header.split(/^History\s*\nDate\s{2,}Description\s{2,}Programmer name[ \t]*$/m)[1]
  const lines = history?.trim().split(/\r?\n/).filter(Boolean) ?? []
  const rows = lines.map(line => line.match(/^(\d{4}-\d{2}-\d{2})\s{2,}(.+?)\s{2,}(\S+)\s*$/))
  if (!rows.length || rows.some(row => !row)) errors.push('missing History rows')
  if (rows[0] && rows[0][2] !== 'Initial Implementation') errors.push('first history row is not Initial Implementation')
  for (const row of rows.filter(Boolean)) {
    if (row[2].length > 32) errors.push('history description over 32 characters: ' + row[2])
    if (row[3] !== 'EPPE') errors.push('history row not credited to EPPE')
  }
  return errors
}

// Walk only the project directories covered by the header policy.
export function listSourceFiles(root) {
  const files = ['index.html', 'vite.config.js', 'tailwind.config.js', 'postcss.config.js'].filter(file => fs.existsSync(path.join(root, file)))
  for (const [dir, pattern, recursive] of [['scripts', /\.mjs$/, false], ['.github/workflows', /\.yml$/, false], ['src', /\.(js|jsx|scss|css)$/, true]]) {
    const folder = path.join(root, dir)
    if (!fs.existsSync(folder)) continue
    for (const entry of fs.readdirSync(folder, { withFileTypes: true, recursive })) {
      const relative = path.relative(root, path.join(entry.parentPath, entry.name))
      if (entry.isFile() && pattern.test(entry.name) && !relative.split(path.sep).some(part => part === 'node_modules' || part === 'dist')) files.push(relative)
    }
  }
  return files.sort()
}

// Check the working directory only on direct CLI invocation.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const files = listSourceFiles(process.cwd())
  const problems = files.flatMap(file => checkHeader(fs.readFileSync(file, 'utf8'), file).map(problem => file + ': ' + problem))
  if (problems.length) {
    console.error(problems.join('\n'))
    process.exitCode = 1
  } else console.log('headers OK: ' + files.length + ' files')
}
