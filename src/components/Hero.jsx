/*
Program name : Hero.jsx
Description  : Open Home with name, offer, two actions and the video.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Follow the reference layout       EPPE
2026-12-10    Show the readings under hero      EPPE
2026-12-10    Lead with before and after        EPPE
2026-12-10    Lead with a full-width photo      EPPE
2026-12-10    Make the hero follow the theme    EPPE
2026-12-11    Centre the hero and add video     EPPE
2026-12-12    Show the readings above video     EPPE
2026-12-13    Pick the video after first draw   EPPE
2026-12-13    Lead with the owner's problem     EPPE
2026-12-14    Style with Tailwind utilities     EPPE
2026-12-14    Fix video size and screen swap    EPPE
2026-12-14    Fit the taller phone video        EPPE
2026-12-14    Match the phone video frame       EPPE
*/

import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { Link } from 'react-router-dom'
import { assetUrl } from '../utils/assetUrl'
import { sampleFix } from '../data/offer'

// Phones get the tall cut so the readings stay legible.
const cuts = {
  wide: { name: 'before-after', width: 1280, height: 720 },
  tall: { name: 'before-after-tall', width: 720, height: 1160 },
}
const matches = query => window.matchMedia?.(query).matches ?? false
// Choose again when the screen crosses the phone width, such as on rotation.
const watchScreen = onChange => {
  const query = window.matchMedia?.('(max-width: 40em)')
  query?.addEventListener?.('change', onChange)
  return () => query?.removeEventListener?.('change', onChange)
}
const screenCut = () => (matches('(max-width: 40em)') ? cuts.tall : cuts.wide)

// Name, headline, one promise, two actions, then the proof in motion.
export default function Hero() {
  const video = useRef(null)
  const [playing, setPlaying] = useState(false)
  // A built page has no screen to read, so it holds an empty frame until the visitor's browser takes over.
  const cut = useSyncExternalStore(watchScreen, screenCut, () => null)

  // Start by itself only for visitors who have not asked for less motion.
  useEffect(() => {
    if (cut && window.matchMedia && !matches('(prefers-reduced-motion: reduce)')) video.current.play()?.catch(() => {})
  }, [cut])

  const toggle = () => (playing ? video.current.pause() : video.current.play()?.catch(() => {}))

  return <section className="hero3 pb-4 pt-10 text-center max-md:text-left lg:pb-8 lg:pt-20" aria-labelledby="hero-title">
    <div className="wrap grid justify-items-center gap-4 max-md:justify-items-stretch">
      <p className="kicker">Evan Exanes, web developer and SEO specialist</p>
      <h1 id="hero-title">Visitors find your website, but few get in&nbsp;touch<span className="sr-only">. </span> <span className="hero__accent">Free site check in 2 working&nbsp;days</span></h1>
      <p className="lead">I fix slow loading, broken phone layouts, search basics and the enquiry button on small business websites, then show you the readings before and after.</p>
      <div className="actions">
        <Link className="button button--primary" to="/contact">Request a free site check</Link>
        <Link className="button button--secondary" to="/sample-fix">See the Sample Fix</Link>
      </div>
      <p className="note">The check is free and you owe nothing afterwards.</p>
      <p className="hero3__proof max-w-[44ch] text-pretty text-[0.9375rem] leading-[1.5]">My own practice site, not a client: on a phone the PageSpeed score went from {sampleFix.pageSpeed.before} to {sampleFix.pageSpeed.after}, and the main content from {sampleFix.pageSpeed.mainBefore} to {sampleFix.pageSpeed.mainAfter}.</p>
      <figure className="mx-0 mb-0 mt-4 w-full max-w-[62rem]">
        <video className="[display:block] aspect-video h-auto w-full rounded-[12px] bg-[var(--denim)] shadow-[0_24px_60px_-24px_rgba(20,35,61,0.55)] max-[40em]:mx-auto max-[40em]:aspect-[720/1160] max-[40em]:max-w-[24rem]" ref={video} src={cut ? assetUrl(`hero/${cut.name}.mp4`) : undefined} poster={cut ? assetUrl(`hero/${cut.name}-poster.jpeg`) : undefined}
          width={cut?.width} height={cut?.height} muted loop playsInline preload="metadata"
          onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
          aria-label="Practice company website before and after the fix. The PageSpeed score on a phone goes from 78 to 85, the main content shows after 4.0 seconds instead of 5.3, and an enquiry button appears on the first screen." />
        <figcaption className="mt-3.5 flex flex-wrap items-center justify-center gap-3 text-[0.875rem] text-muted max-md:justify-start">
          <span>My own practice site, not a client, fixed on 4 December 2026. PageSpeed Insights, one run each.</span>
          <button type="button" className="min-h-[44px] cursor-pointer rounded-[var(--radius-control)] border border-solid border-field-border bg-surface px-3.5 py-2 font-body text-[0.875rem] font-medium leading-none text-ink" onClick={toggle}>{playing ? 'Pause video' : 'Play video'}</button>
        </figcaption>
      </figure>
    </div>
  </section>
}
