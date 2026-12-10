/*
Program name : ContactForm.jsx
Description  : Guestbook form with five field types and inline errors.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Report the visitor type           EPPE
2026-12-10    Add hints and required marks      EPPE
2026-12-10    Match the contact form hints      EPPE
*/

import { useRef, useState } from 'react'
import TextField from './TextField'
import { validateGuestbook } from '../utils/validateGuestbook'

// Options shown by the select, radio and checkbox groups.
const roles = ['Recruiter or hiring manager', 'Developer or tech peer', 'Small business owner', 'Student or instructor', 'Other']
const parts = ['Work', 'Gallery', 'About', 'Credits']
const interestOptions = ['Case studies', 'More school projects', 'Technical notes', 'Live demos']
const emptyValues = { name: '', role: '', part: '', interests: [], note: '' }

// Return the attributes that link a field to its error text.
function errorProps(error, id) {
  return error ? { 'aria-invalid': 'true', 'aria-describedby': id + '-error' } : {}
}

// Keep answers in state, validate on submit and show them back in an alert.
export default function ContactForm({ onSigned }) {
  const [values, setValues] = useState(emptyValues)
  const [errors, setErrors] = useState({})
  const nameRef = useRef(null)
  const roleRef = useRef(null)
  const partRef = useRef(null)
  const noteRef = useRef(null)

  // Update text, select and radio fields by name; checkboxes toggle a list entry.
  function handleChange(event) {
    const { name, value, type, checked } = event.target
    if (type === 'checkbox') {
      setValues((prev) => ({ ...prev, interests: checked ? [...prev.interests, value] : prev.interests.filter(item => item !== value) }))
      return
    }
    setValues((prev) => ({ ...prev, [name]: value }))
  }

  // Focus the first invalid field, or alert a summary and clear the form.
  function handleSubmit(event) {
    event.preventDefault()
    const found = validateGuestbook(values)
    setErrors(found)
    const order = [['name', nameRef], ['role', roleRef], ['part', partRef], ['note', noteRef]]
    const first = order.find(([field]) => found[field])
    if (first) {
      first[1].current?.focus()
      return
    }
    const seen = values.interests.length ? ' Wants to see: ' + values.interests.join(', ') + '.' : ''
    window.alert('Thanks, ' + values.name.trim() + ' (' + values.role + '). You looked at ' + values.part + ' most.' + seen + ' Nothing was saved or sent.')
    onSigned?.(values.role)
    setValues(emptyValues)
    setErrors({})
  }

  return <form className="form" noValidate onSubmit={handleSubmit}>
    <p className="field__hint">* Required</p>
    <TextField ref={nameRef} id="guest-name" name="name" label="Your name" required placeholder="Your name" autoComplete="name" value={values.name} onChange={handleChange} error={errors.name} />

    <div className="field">
      <label htmlFor="guest-role" data-required>You are a...</label>
      <select ref={roleRef} id="guest-role" name="role" value={values.role} onChange={handleChange} {...errorProps(errors.role, 'guest-role')}>
        <option value="">Choose who you are</option>
        {roles.map(role => <option key={role} value={role}>{role}</option>)}
      </select>
      {errors.role ? <p id="guest-role-error" className="field__error">{errors.role}</p> : null}
    </div>

    <fieldset className="field" role="radiogroup" {...errorProps(errors.part, 'guest-part')}>
      <legend data-required>Which part did you look at most?</legend>
      {parts.map((part, position) =>
        <label key={part} className="choice">
          <input ref={position === 0 ? partRef : undefined} type="radio" name="part" value={part} checked={values.part === part} onChange={handleChange} />
          {part}
        </label>)}
      {errors.part ? <p id="guest-part-error" className="field__error">{errors.part}</p> : null}
    </fieldset>

    <fieldset className="field">
      <legend>What would you like to see next?</legend>
      {interestOptions.map(option =>
        <label key={option} className="choice">
          <input type="checkbox" name="interests" value={option} checked={values.interests.includes(option)} onChange={handleChange} />
          {option}
        </label>)}
    </fieldset>

    <div className="field">
      <label htmlFor="guest-note">Leave a note</label>
      <textarea ref={noteRef} id="guest-note" name="note" rows="4" placeholder="Your message: what did you like, or what would you change?" value={values.note} onChange={handleChange} {...errorProps(errors.note, 'guest-note')} />
      <p className="field__hint">{values.note.length} of 500 characters</p>
      {errors.note ? <p id="guest-note-error" className="field__error">{errors.note}</p> : null}
    </div>

    {Object.values(errors).some(Boolean) ? <p className="field__error" role="alert">Please fill in the marked fields.</p> : null}
    <button type="submit" className="button button--primary">Sign the guestbook</button>
  </form>
}
