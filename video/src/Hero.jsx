/*
Program name : Hero.jsx
Description  : Animate the practice site before and after its fix.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-11

History
Date          Description                       Programmer name
2026-12-11    Initial Implementation            EPPE
*/

import { AbsoluteFill, Easing, Img, continueRender, delayRender, interpolate, staticFile, useCurrentFrame } from 'remotion'

export const FPS = 30
export const DURATION = 330

// The site's own denim palette.
const night = '#14233D'
const paper = '#F7F5F2'
const soft = '#B7C6DE'
const rust = '#E0906B'
const green = '#7FCF9C'

// Load the two site fonts before any frame is drawn.
const fonts = delayRender('fonts')
Promise.all([
  new FontFace('Plex', `url(${staticFile('fonts/ibm-plex-sans-latin.woff2')})`, { weight: '100 700' }).load(),
  new FontFace('News', `url(${staticFile('fonts/newsreader-latin.woff2')})`, { weight: '200 800' }).load(),
]).then(faces => { faces.forEach(face => document.fonts.add(face)); continueRender(fonts) })

// Ease a value between two frames and hold it outside them.
const ease = (frame, from, to, a = 0, b = 1) =>
  interpolate(frame, [from, to], [a, b], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.2, 0.7, 0.2, 1) })

// The fix happens between these frames.
const START = 105
const END = 165

// A phone that wipes from the old screen to the repaired one.
function Phone({ frame, left, top }) {
  const wipe = ease(frame, START, END)
  const ring = ease(frame, 180, 205)
  const shot = { position: 'absolute', top: 0, left: 0, width: '100%' }
  return <div style={{ position: 'absolute', left, top, width: 440, height: 576, padding: 12, borderRadius: 44, background: '#05080F', boxShadow: '0 30px 80px rgba(0,0,0,0.45)' }}>
    <div style={{ position: 'relative', width: 416, height: 552, overflow: 'hidden', borderRadius: 32, background: '#1E1C40' }}>
      <Img src={staticFile('gallery/samplefix-before-phone.webp')} style={shot} />
      <div style={{ position: 'absolute', inset: 0, clipPath: `inset(0 0 ${(1 - wipe) * 100}% 0)` }}>
        <Img src={staticFile('gallery/samplefix-after-phone.webp')} style={shot} />
      </div>
      {wipe > 0 && wipe < 1 && <div style={{ position: 'absolute', left: 0, right: 0, top: wipe * 552 - 3, height: 6, background: rust }} />}
      <div style={{ position: 'absolute', left: 96, top: 484, width: 224, height: 58, borderRadius: 12, border: `5px solid ${green}`, opacity: ring, transform: `scale(${1.25 - 0.25 * ring})` }} />
    </div>
  </div>
}

// One reading that counts from its old value to its new one.
function Reading({ frame, label, from, to, digits = 0, unit = '', style }) {
  const value = ease(frame, START, END, from, to)
  const done = frame >= END
  return <div style={{ borderTop: '1px solid rgba(183,198,222,0.35)', paddingTop: 18, ...style }}>
    <div style={{ font: '500 92px/1 News', color: done ? green : rust, fontVariantNumeric: 'tabular-nums' }}>{value.toFixed(digits)}{unit}</div>
    <div style={{ font: '400 25px/1.35 Plex', color: soft, marginTop: 8 }}>{label}</div>
  </div>
}

// Wide screens put the phone beside the readings; narrow screens stack them.
export default function Hero({ tall = false }) {
  const frame = useCurrentFrame()
  const after = frame >= (START + END) / 2
  const loop = ease(frame, DURATION - 12, DURATION - 1, 1, 0) * ease(frame, 0, 10)
  const closing = ease(frame, 215, 235)
  const heading = <>
    <div style={{ font: '600 30px/1 Plex', color: after ? green : rust }}>{after ? 'After the fix' : 'Before the fix'}</div>
    <div style={{ font: '500 40px/1.2 News', color: paper, marginTop: 14, minHeight: 96 }}>
      {after ? 'An enquiry button on the first screen' : 'A visitor finds no way to enquire'}
    </div>
  </>
  const readings = [
    { label: 'PageSpeed score on a phone', from: 78, to: 85 },
    { label: 'until the main content shows', from: 5.3, to: 4.0, digits: 1, unit: ' s' },
  ]
  const line = <div style={{ font: 'italic 400 28px/1.35 News', color: paper, marginTop: 28, opacity: closing, transform: `translateY(${(1 - closing) * 16}px)` }}>
    Repaired on a copy. The live site waits for your approval.
  </div>
  return <AbsoluteFill style={{ background: night }}>
    <AbsoluteFill style={{ opacity: loop }}>
      <Phone frame={frame} left={tall ? 140 : 130} top={tall ? 205 : 72} />
      {tall ? <>
        <div style={{ position: 'absolute', left: 60, top: 36, width: 600 }}>{heading}</div>
        <div style={{ position: 'absolute', left: 60, top: 810, width: 600 }}>
          <div style={{ display: 'flex', gap: 40 }}>
            {readings.map(item => <Reading key={item.label} frame={frame} {...item} style={{ flex: 1 }} />)}
          </div>
          {line}
        </div>
      </> : <div style={{ position: 'absolute', left: 660, top: 52, width: 520 }}>
        {heading}
        {readings.map(item => <Reading key={item.label} frame={frame} {...item} style={{ marginTop: 22 }} />)}
        {line}
      </div>}
    </AbsoluteFill>
  </AbsoluteFill>
}
