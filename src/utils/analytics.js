/*
Program name : analytics.js
Description  : Load Google Analytics only after the visitor accepts it.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-13

History
Date          Description                       Programmer name
2026-12-13    Initial Implementation            EPPE
2026-12-13    Add the GA4 Measurement ID        EPPE
*/

// The GA4 Measurement ID of this site; it is public in the page by design.
export const measurementId = 'G-PYZ3PQ56M4'

// The visitor's answer: 'granted', 'denied' or nothing yet.
export const consentKey = 'portfolio-spa:analytics'

// Reads the saved answer; blocked storage counts as no answer.
export function savedConsent() {
  try { return localStorage.getItem(consentKey) } catch { return null }
}

// Keeps the answer on this device.
export function saveConsent(value) {
  try { localStorage.setItem(consentKey, value) } catch { /* storage refused: the answer lasts for this visit */ }
}

// Adds Google's script once; GA4 itself counts later page changes from the address history.
export function startAnalytics(id = measurementId) {
  if (!id) return
  window['ga-disable-' + id] = false
  if (document.getElementById('ga4')) return
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() { window.dataLayer.push(arguments) }
  window.gtag('js', new Date())
  window.gtag('config', id)
  const script = document.createElement('script')
  script.id = 'ga4'
  script.async = true
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id
  document.head.appendChild(script)
}

// Stops counting and removes the Analytics cookies after the visitor declines.
export function stopAnalytics(id = measurementId) {
  if (id) window['ga-disable-' + id] = true
  const names = document.cookie.split(';').map(part => part.split('=')[0].trim()).filter(name => name.startsWith('_ga'))
  for (const name of names) {
    for (const domain of ['', '; domain=' + location.hostname, '; domain=.' + location.hostname]) {
      document.cookie = name + '=; max-age=0; path=/' + domain
    }
  }
}

// Counts one sent site check request, only when Analytics is running.
export function countCheckRequest() {
  if (savedConsent() === 'granted') window.gtag?.('event', 'generate_lead')
}
