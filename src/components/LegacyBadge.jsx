/*
Program name : LegacyBadge.jsx
Description  : Class component badge for the school, with expandable details.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Redesign the school badge         EPPE
2026-12-10    Show APC as an education entry    EPPE
*/

import { Component } from 'react'
import '../styles/variables.scss'
import { assetUrl } from '../utils/assetUrl'

// A class component kept on purpose to show lifecycle methods.
class LegacyBadge extends Component {
  state = { expanded: false }

  // Log once when the badge first appears.
  componentDidMount() {
    console.info('[badge] mounted')
  }

  // Flip the details open or closed.
  handleToggle = () => {
    this.setState(prev => ({ expanded: !prev.expanded }))
  }

  render() {
    const { expanded } = this.state
    return <div className="school apc-badge">
      <img className="school__logo" src={assetUrl('education/logo-apc.webp')} alt="" width="256" height="256" loading="lazy" />
      <div className="school__text">
        <h3>Asia Pacific College <abbr title="Asia Pacific College">APC</abbr></h3>
        <p>Bachelor of Science in Information Technology (BSIT)</p>
        <p className="school__years">2025 to 2029, expected graduation</p>
      </div>
      <button type="button" className="apc-badge__toggle" aria-expanded={expanded} aria-controls="apc-badge-details" onClick={this.handleToggle}>
        {expanded ? 'Hide details' : 'Show details'}
      </button>
      {expanded ? <p id="apc-badge-details" className="apc-badge__details">Makati City. Second year, Term 2.</p> : null}
    </div>
  }
}

export default LegacyBadge
