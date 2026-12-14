/*
Program name : CheckForm.jsx
Description  : Send a free site check request by email service.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Add hints and required marks      EPPE
2026-12-12    Add a next step after sending     EPPE
2026-12-13    Count a sent request             EPPE
2026-12-14    Style with Tailwind utilities     EPPE
*/

import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { validateCheck } from '../utils/validateCheck'
import { links } from '../data/links'
import { countCheckRequest } from '../utils/analytics'

// Public form key of the Web3Forms service, safe to ship in the browser.
const accessKey = 'dae31f1c-c049-45db-a905-1a70c41cd405'
// The address the reply is sent from is the public email address of this site.
const replyFrom = links.find(link => link.label === 'Email').value
const fields = [
  { name: 'name', label: 'Name', type: 'text', auto: 'name', hint: 'Your name' },
  { name: 'email', label: 'Email address', type: 'email', auto: 'email', hint: 'you@yourbusiness.com' },
  { name: 'website', label: 'Website address', type: 'text', auto: 'url', hint: 'yourwebsite.com' },
]

// Keep the typed text when sending fails, so nothing is lost.
export default function CheckForm() {
  const [values, setValues] = useState({ name: '', email: '', website: '', message: '', botcheck: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const form = useRef(null)

  // Store each field under its own name.
  function handleChange(event) {
    const { name, value } = event.target
    setValues(prev => ({ ...prev, [name]: value }))
    setErrors(prev => ({ ...prev, [name]: undefined }))
  }

  // Validate, focus the first problem, then post the request.
  async function handleSubmit(event) {
    event.preventDefault()
    const found = validateCheck(values)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) { form.current.elements[first].focus(); return }
    setStatus('sending')
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: accessKey, subject: 'Free site check request', ...values }),
      })
      if (response.ok) countCheckRequest()
      setStatus(response.ok ? 'sent' : 'failed')
    } catch {
      setStatus('failed')
    }
  }

  // After sending: repeat the promise, say where the reply comes from, and give the visitor something to read.
  if (status === 'sent') return <div className="form-card grid gap-5 border border-solid border-line bg-surface p-6 shadow-[0_24px_48px_-32px_#1A1C1E40]" role="status">
    <h2>Request sent</h2>
    <p>I will check your site and email your readings within 2 working days.</p>
    <p>The reply comes from {replyFrom}. If it is not in your inbox, look in your spam folder.</p>
    <div className="actions">
      <Link className="arrow-link" to="/sample-fix">Read the Sample Fix while you wait</Link>
      <Link className="arrow-link" to="/work">See the case studies</Link>
    </div>
  </div>
  return <form ref={form} className="form-card grid gap-5 border border-solid border-line bg-surface p-6 shadow-[0_24px_48px_-32px_#1A1C1E40]" onSubmit={handleSubmit} noValidate aria-label="Free site check">
    <p className="text-[0.875rem] text-muted">* Required</p>
    {fields.map(field => <p className="field m-0 grid min-w-0 gap-1.5 border-0 p-0" key={field.name}>
      <label className="p-0 font-semibold" htmlFor={'check-' + field.name} data-required>{field.label}</label>
      <input className="w-full min-h-[44px] rounded-[var(--radius-control)] border border-solid border-field-border bg-surface px-3 py-2 text-ink placeholder:text-muted placeholder:opacity-100 aria-[invalid=true]:border-danger" id={'check-' + field.name} name={field.name} type={field.type} placeholder={field.hint} required autoComplete={field.auto} value={values[field.name]} onChange={handleChange}
        aria-invalid={errors[field.name] ? 'true' : undefined} aria-describedby={errors[field.name] ? 'check-' + field.name + '-error' : undefined} />
      {errors[field.name] && <span className="text-[0.9375rem] text-danger" id={'check-' + field.name + '-error'}>{errors[field.name]}</span>}
    </p>)}
    <p className="field m-0 grid min-w-0 gap-1.5 border-0 p-0">
      <label className="p-0 font-semibold" htmlFor="check-message">Notes</label>
      <textarea className="w-full min-h-[44px] rounded-[var(--radius-control)] border border-solid border-field-border bg-surface px-3 py-2 text-ink placeholder:text-muted placeholder:opacity-100 aria-[invalid=true]:border-danger" id="check-message" name="message" rows="3" placeholder="What feels slow or broken?" value={values.message} onChange={handleChange} />
    </p>
    <input className="absolute left-[-999rem]" type="text" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" value={values.botcheck} onChange={handleChange} />
    {Object.values(errors).some(Boolean) && <p className="text-[0.9375rem] text-danger" role="alert">Please fill in the marked fields.</p>}
    <button className="button button--primary justify-self-start" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending...' : 'Send my request'}</button>
    {status === 'failed' && <p className="text-[0.9375rem] text-danger" role="alert">That did not send. Your text is still here. Email me at exanesevan@gmail.com.</p>}
    <small>I use these details only to reply to you. Read the <Link to="/privacy">privacy notice</Link>.</small>
  </form>
}
