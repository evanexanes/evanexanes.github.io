/*
Program name : Modal.jsx
Description  : Show a named dialog through the page's modal root.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Accept a style variant            EPPE
*/

import { useEffect, useId, useRef } from 'react'
import { createPortal } from 'react-dom'

// Open a native modal dialog and hand focus back to its opener on close.
export default function Modal({ isOpen, onClose, title, children, className = '' }) {
  const dialogRef = useRef(null)
  const openerRef = useRef(null)
  const titleId = useId()

  // Remember the opener once, then show the dialog if it is not open yet.
  useEffect(() => {
    if (!isOpen) return
    openerRef.current ??= document.activeElement
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [isOpen])

  // Return focus to the opener after the dialog closes.
  useEffect(() => {
    if (isOpen) return
    const opener = openerRef.current
    openerRef.current = null
    if (opener && typeof opener.focus === 'function') opener.focus()
  }, [isOpen])

  // Escape asks the parent to close instead of closing behind React's back.
  function handleCancel(event) {
    event.preventDefault()
    onClose()
  }

  if (!isOpen) return null

  const modalRoot = document.getElementById('modal-root')
  if (!modalRoot) return null

  return createPortal(
    <dialog ref={dialogRef} className={'modal ' + className} aria-labelledby={titleId} onCancel={handleCancel}>
      <div className="modal__head">
        <h2 id={titleId}>{title}</h2>
        <button type="button" className="button button--ghost" onClick={onClose}>Close</button>
      </div>
      <div className="modal__body">{children}</div>
    </dialog>,
    modalRoot,
  )
}
