/*
Program name : brand.test.js
Description  : Check one accent colour, denim, is used.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-13

History
Date          Description                       Programmer name
2026-12-13    Initial Implementation            EPPE
2026-12-13    Pin the 60-30-10 colour system    EPPE
*/

// @vitest-environment node
import fs from 'node:fs'
import { describe, expect, test } from 'vitest'

const styles = ['src/styles/global.css', 'src/styles/variables.scss', 'src/components/Header.module.css']

describe('one brand colour', () => {
  test.each(styles)('%s draws nothing in rust or amber', file => {
    const css = fs.readFileSync(file, 'utf8')
    expect(css).not.toMatch(/--rust|#A8432A|#E0906B|#D9A441/i)
  })

  test('icons sit on a light denim circle', () => {
    const css = fs.readFileSync('src/styles/global.css', 'utf8')
    expect(css).toMatch(/--accent-soft:/)
    expect(css).toMatch(/\.icon \{[^}]*background: var\(--accent-soft\)/)
  })
})

// Read the colour tokens declared in one theme block of the stylesheet.
function tokens(selector) {
  const css = fs.readFileSync('src/styles/global.css', 'utf8')
  const blocks = [...css.matchAll(new RegExp(`^${selector} \\{([^}]*--bg:[^}]*)\\}`, 'gm'))]
  return Object.fromEntries([...blocks[0][1].matchAll(/--([\w-]+):\s*(#[0-9A-Fa-f]{6})\b/g)].map(m => [m[1], m[2]]))
}

// WCAG 2.x contrast ratio between two hex colours.
function ratio(a, b) {
  const light = hex => {
    const [r, g, bl] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(c => c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl
  }
  const [hi, lo] = [light(a), light(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

describe.each([['light', ':root'], ['dark', '\\[data-theme="dark"\\]']])('%s theme contrast', (name, selector) => {
  test.each([
    ['ink', 'bg', 4.5], ['muted', 'bg', 4.5], ['muted', 'tint', 4.5], ['accent', 'bg', 4.5], ['accent', 'surface', 4.5],
    ['on-accent', 'accent', 4.5], ['on-pop', 'pop', 4.5], ['on-pop', 'pop-hover', 4.5], ['on-denim', 'denim', 4.5],
    ['on-denim-muted', 'denim', 4.5], ['pop-on-denim', 'denim', 4.5], ['on-night', 'night', 4.5], ['field-border', 'surface', 3],
  ])('%s on %s reaches %s:1', (text, ground, least) => {
    const t = tokens(selector)
    expect(ratio(t[text], t[ground])).toBeGreaterThanOrEqual(least)
  })
})

describe('where the colours go', () => {
  const css = fs.readFileSync('src/styles/global.css', 'utf8')
  const header = fs.readFileSync('src/components/Header.module.css', 'utf8')
  // The first rule that starts with exactly this selector.
  const rule = (sheet, selector) => sheet.split('\n').find(line => line.startsWith(selector + ' {')) ?? ''

  test('primary actions use the pop', () => {
    expect(css).toMatch(/\.button--primary:visited \{ background: var\(--pop\); color: var\(--on-pop\)/)
    expect(rule(header, '.nav a.contact')).toContain('background: var(--pop)')
  })

  test('every request button and number marker takes the pop, never the link colour', () => {
    const buttons = header.split('\n').filter(line => line.includes('.nav a.contact {'))
    expect(buttons.filter(line => line.includes('background: var(--accent)'))).toEqual([])
    const markers = css.split('\n').filter(line => /^\.(how li::before|finding__number|rank|steps li::before|timeline > li::before) \{/.test(line))
    expect(markers.filter(line => line.includes('background: var(--accent)'))).toEqual([])
  })

  test.each(['.final-cta', '.sheet__part--keep', '.repo-panel'])('%s is a denim block', selector => {
    expect(rule(css, selector)).toContain('background: var(--denim)')
  })

  test('a boxed closing band keeps its words off the edges', () => {
    expect(rule(css, '.wrap > .final-cta')).toContain('padding-inline:')
  })

  test('on wide screens the request button drops the phone menu top margin and the links are centred', () => {
    const wide = header.slice(header.indexOf('@media (min-width: 75em)'))
    expect(wide.split('\n').find(line => line.startsWith('  .nav a.contact {'))).toContain('margin: 0 0 0 0.5rem')
    expect(wide).toContain('.nav > a:first-child { margin-left: auto; }')
    expect(wide).toContain('.nav :global(.theme-toggle) { display: inline-grid; margin-left: auto; }')
  })

  test('the browser bar takes the theme page colours', () => {
    const app = fs.readFileSync('src/App.jsx', 'utf8')
    expect(app).toContain("theme === 'dark' ? '#0B1322' : '#F7F5F2'")
  })

  test('a boxed closing band at the end of a page keeps space above the footer', () => {
    expect(rule(css, '.wrap > .final-cta:last-child')).toContain('margin-bottom: 0')
  })

  test('the closing band recolours its focus ring, the repository cards keep their own ink', () => {
    expect(rule(css, '.final-cta')).toContain('--focus: var(--pop-on-denim)')
    expect(rule(css, '.repo-panel')).not.toContain('--ink:')
  })
})
