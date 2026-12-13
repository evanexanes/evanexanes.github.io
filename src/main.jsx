/*
Program name : main.jsx
Description  : Mount the portfolio in strict mode.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-13    Reuse the pre-built markup        EPPE
*/

import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './styles/global.css'
import './styles/index.css'
import './styles/variables.scss'
import App from './App'
import { canHydrate } from './utils/canHydrate'

// Take over the pre-built page when it matches the address, and draw it afresh when it does not.
const root = document.getElementById('root')
const app = <StrictMode><App /></StrictMode>
if (canHydrate(root, window.location)) hydrateRoot(root, app)
else createRoot(root).render(app)
