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
2026-12-13    Link schools, remove the tag      EPPE
*/

import { Component } from 'react'
import '../styles/variables.scss'
import { assetUrl } from '../utils/assetUrl'

// A class component kept on purpose to show state and lifecycle methods.
class LegacyBadge extends Component {
  state = { logoFailed: false }

  // Log once when the badge first appears.
  componentDidMount() {
    console.info('[badge] mounted')
  }

  // Drop the seal if the picture cannot load, so no broken image shows.
  handleLogoError = () => {
    this.setState({ logoFailed: true })
  }

  render() {
    return <div className="school apc-badge">
      {this.state.logoFailed ? <span /> : <img className="school__logo" src={assetUrl('education/logo-apc.webp')} alt="" width="256" height="256" loading="lazy" onError={this.handleLogoError} />}
      <div className="school__text">
        <h3><a href="https://www.apc.edu.ph">Asia Pacific College</a></h3>
        <p>Bachelor of Science in Information Technology (BSIT)</p>
        <p className="school__years">2025 to 2029, expected graduation</p>
      </div>
    </div>
  }
}

export default LegacyBadge
