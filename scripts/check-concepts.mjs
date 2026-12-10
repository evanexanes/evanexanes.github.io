/*
Program name : check-concepts.mjs
Description  : Confirm each of the 31 React and ES6 checklist concepts.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..')

// Find a source file by name anywhere under src/.
const all = fs.readdirSync(path.join(root, 'src'), { recursive: true }).map(file => path.join('src', file))
const sources = all.filter(file => /\.(js|jsx)$/.test(file) && !/\.test\./.test(file))
function read(name) {
  const match = all.find(file => path.basename(file) === name)
  if (!match) return ''
  return fs.readFileSync(path.join(root, match), 'utf8')
}

// Each row passes when every pattern matches its file.
const rows = [
  [2, 'Arrow functions', [['App.jsx', [/=>/]], ['ProjectCard.jsx', [/=>/]]]],
  [3, 'Class component', [['LegacyBadge.jsx', [/class\s+LegacyBadge\s+extends\s+(React\.)?Component/]]]],
  [4, 'Array map with keys', [['App.jsx', [/\.map\(/]], ['Gallery.jsx', [/\.map\(/]]]],
  [5, 'Destructuring', [['ProjectCard.jsx', [/\(\{\s*\w+/]], ['ContactForm.jsx', [/const\s*\{[^}]*\}\s*=\s*event\.target/]]]],
  [6, 'Modules and imports', [['App.jsx', [/from '\.\/components\//, /from '\.\/pages\//, /from '\.\/context\//, /from '\.\/hoc\//]]]],
  [7, 'Ternary operator', [['ProjectCard.jsx', [/\s\?\s[^:\n]+\s:\s/]], ['App.jsx', [/\s\?\s[^:\n]+\s:\s/]]]],
  [8, 'Spread operator', [['withLogger.jsx', [/\{\.\.\.props\}/]], ['ContactForm.jsx', [/\.\.\.prev/]]]],
  [9, 'JSX attributes', [['Gallery.jsx', [/alt=\{/]], ['LegacyBadge.jsx', [/title="/]]]],
  [10, 'If statement', [['ProjectCard.jsx', [/\bif\s*\(/]]]],
  [11, 'Props and children', [['ThemeContext.jsx', [/\bchildren\b/]], ['ProjectCard.jsx', [/\bchildren\b/]]]],
  [12, 'Events and conditional rendering', [['App.jsx', [/on[A-Z]\w*=\{/]], ['Modal.jsx', [/return null/]]]],
  [13, 'Lists of images', [['Gallery.jsx', [/\.map\(/, /<img\b/]], ['GalleryPage.jsx', [/<Modal\b/]]]],
  [14, 'Forms', [['TextField.jsx', [/type="text"/]], ['ContactForm.jsx', [/<TextField\b/, /<textarea\b/, /<select\b/, /type="checkbox"/, /type="radio"/, /onSubmit=\{/, /alert\(/]]]],
  [15, 'Portals', [['Modal.jsx', [/createPortal\(/, /modal-root/]]]],
  [16, 'Lazy loading and Suspense', [['App.jsx', [/lazy\(/, /<Suspense\b/]]]],
  [17, 'Router', [['App.jsx', [/BrowserRouter/, /<Routes\b/, /<Route\b/]]]],
  [18, 'Transitions', [['App.jsx', [/useTransition\(/, /startTransition\(/]]]],
  [19, 'forwardRef', [['TextField.jsx', [/forwardRef\(/]], ['ContactForm.jsx', [/ref=\{/]]]],
  [20, 'Higher-order component', [['withLogger.jsx', [/withLogger\s*=?\s*\(?\s*\(?\s*WrappedComponent/]]]],
  [21, 'Responsive CSS', [['global.css', [/@media\s*\(min-width/, /display:\s*(flex|grid)/]]]],
  [22, 'Sass', [['variables.scss', [/\$apc-blue\s*:\s*#003366/i, /\$apc-gold\s*:\s*#f2a900/i, /&__/]]]],
  [23, 'CSS Modules', [['Header.jsx', [/import styles from '\.\/Header\.module\.css'/, /styles\./]]]],
  [24, 'Inline styles', [['ProjectCard.jsx', [/style=\{/]], ['App.jsx', [/opacity:\s*isPending/]]]],
  [25, 'useState', [['ContactForm.jsx', [/useState\(/]], ['App.jsx', [/useState\(/]]]],
  [26, 'useEffect', [['App.jsx', [/useEffect\(/, /document\.title/]], ['withLogger.jsx', [/useEffect\(/]]]],
  [27, 'useContext', [['App.jsx', [/useContext\(/]]]],
  [28, 'useRef', [['ContactForm.jsx', [/useRef\(/, /\.focus\(\)/]]]],
  [29, 'useReducer', [['ThemeContext.jsx', [/useReducer\(/]]]],
  [30, 'useCallback', [['App.jsx', [/useCallback\(/]]]],
  [31, 'useMemo', [['App.jsx', [/useMemo\(/]]]],
]

// Rows 1 and 4 also need checks that nothing in src/ breaks the rule.
const missing = []
const sourceText = sources.map(file => fs.readFileSync(path.join(root, file), 'utf8'))
if (sourceText.some(text => /\bvar\s+[A-Za-z_$][\w$]*\s*[=;,]/.test(text))) missing.push('1 let and const only: a var declaration was found')
if (sourceText.some(text => /key=\{\s*(i|index|idx)\b/.test(text))) missing.push('4 Array map with keys: an index is used as a key')
for (const [row, concept, checks] of rows) {
  for (const [file, patterns] of checks) {
    const text = read(file)
    for (const pattern of patterns) if (!pattern.test(text)) missing.push(row + ' ' + concept + ': ' + file + ' lacks ' + pattern)
  }
}

// Report the count, or each missing row, and exit accordingly.
const failedRows = new Set(missing.map(line => line.split(' ')[0]))
console.log('concepts: ' + (31 - failedRows.size) + '/31')
if (missing.length) {
  for (const line of missing) console.log('  missing row ' + line)
  process.exit(1)
}
