/*
Program name : TextField.jsx
Description  : Labelled text input that forwards its ref to the input.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Mark required fields              EPPE
*/

import { forwardRef } from 'react'

// The error text is linked to the input only while it exists.
const TextField = forwardRef(function TextField({ id, label, error, ...inputProps }, ref) {
  const errorId = id + '-error'
  return <div className="field">
    <label htmlFor={id} data-required={inputProps.required || undefined}>{label}</label>
    <input ref={ref} id={id} type="text" aria-invalid={error ? 'true' : undefined} aria-describedby={error ? errorId : undefined} {...inputProps} />
    {error ? <p id={errorId} className="field__error">{error}</p> : null}
  </div>
})

export default TextField
