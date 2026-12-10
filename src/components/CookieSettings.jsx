/*
Program name : CookieSettings.jsx
Description  : Say what is stored and let the visitor choose.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

import { useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import Modal from './Modal'
import { ThemeContext } from '../context/ThemeContext'

// The footer button opens the only setting this site has.
export default function CookieSettings() {
  const [open, setOpen] = useState(false)
  const theme = useContext(ThemeContext)
  if (!theme) return null
  return <>
    <button type="button" className="footer-button" onClick={() => setOpen(true)}>Cookie settings</button>
    <Modal isOpen={open} onClose={() => setOpen(false)} title="Cookie settings">
      <div className="details">
        <p>This site sets no cookies and has no analytics or advertising trackers.</p>
        <label className="choice">
          <input type="checkbox" checked={theme.remember} onChange={event => theme.setRemember(event.target.checked)} />
          Remember my light or dark theme on this device
        </label>
        <p>The GitHub repository list loads only when you press its button, and the contact form sends only when you submit it.</p>
        <p><Link to="/privacy" onClick={() => setOpen(false)}>Read the privacy notice</Link></p>
        <div className="actions"><button type="button" className="button button--primary" onClick={() => setOpen(false)}>Save and close</button></div>
      </div>
    </Modal>
  </>
}
