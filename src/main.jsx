/*
Program name : main.jsx
Description  : Mount the portfolio in strict mode.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/global.css'
import './styles/index.css'
import './styles/variables.scss'
import App from './App'

// Mount the application after base and utility styles load.
createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)
