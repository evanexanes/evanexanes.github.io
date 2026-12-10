/*
Program name : LegacyBadge.jsx
Description  : Class component badge for the school, with expandable details.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Redesign the school badge         EPPE
*/

import { Component } from 'react'
import '../styles/variables.scss'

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
    return <div className="apc-badge">
      <span className="apc-badge__mark" aria-hidden="true" />
      <p className="apc-badge__label"><abbr title="Asia Pacific College">APC</abbr> BSIT, class of 2029</p>
      <button type="button" className="apc-badge__toggle" aria-expanded={expanded} aria-controls="apc-badge-details" onClick={this.handleToggle}>
        {expanded ? 'Hide details' : 'Show details'}
      </button>
      {expanded ? <p id="apc-badge-details" className="apc-badge__details">Bachelor of Science in Information Technology at Asia Pacific College, Makati City. Second year, Term 2.</p> : null}
    </div>
  }
}

export default LegacyBadge
