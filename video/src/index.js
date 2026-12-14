/*
Program name : index.js
Description  : Register the hero video composition with Remotion.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-11

History
Date          Description                       Programmer name
2026-12-11    Initial Implementation            EPPE
2026-12-14    Add room under the tall cut       EPPE
*/

import { createElement, Fragment } from 'react'
import { Composition, registerRoot } from 'remotion'
import Hero, { DURATION, FPS } from './Hero.jsx'

// A 16:9 cut for desktops and a tall cut for phones.
function Root() {
  const shared = { component: Hero, durationInFrames: DURATION, fps: FPS }
  return createElement(Fragment, null,
    createElement(Composition, { ...shared, id: 'Hero', width: 1280, height: 720, defaultProps: { tall: false } }),
    createElement(Composition, { ...shared, id: 'HeroTall', width: 720, height: 1160, defaultProps: { tall: true } }))
}

registerRoot(Root)
