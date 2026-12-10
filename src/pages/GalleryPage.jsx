/*
Program name : GalleryPage.jsx
Description  : Filter the screenshot gallery and preview one picture.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Add gallery filter and preview    EPPE
2026-12-10    Add preview controls              EPPE
2026-12-10    Remove the questions block        EPPE
2026-12-10    Show twelve pictures at first     EPPE
*/

import { useCallback, useEffect, useMemo, useState } from 'react'
import Gallery from '../components/Gallery'
import Modal from '../components/Modal'
import FinalCta from '../components/FinalCta'
import { assetUrl } from '../utils/assetUrl'
import { gallery, galleryCategories, filterGallery } from '../data/gallery'

// Count each category once for the lead sentence.
const siteCount = gallery.filter(item => item.category === 'own-site').length
const schoolCount = gallery.filter(item => item.category === 'school').length
const fixCount = gallery.filter(item => item.category === 'sample-fix').length

// Keep the chosen category and the open picture in page state.
export default function GalleryPage() {
  const [category, setCategory] = useState('all')
  const [openId, setOpenId] = useState(null)
  const [showAll, setShowAll] = useState(false)
  const visible = useMemo(() => filterGallery(gallery, category), [category])
  const openItem = gallery.find(item => item.id === openId) ?? null

  // Step through the pictures in the current filter, wrapping at both ends.
  const step = useCallback(by => setOpenId(id => {
    const at = visible.findIndex(item => item.id === id)
    return at < 0 ? id : visible[(at + by + visible.length) % visible.length].id
  }), [visible])

  // Arrow keys move between pictures while the preview is open.
  useEffect(() => {
    if (openId === null) return undefined
    const handleKey = event => {
      if (event.key === 'ArrowRight') step(1)
      if (event.key === 'ArrowLeft') step(-1)
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [openId, step])

  return <>
    <section className="page-stack">
      <p className="eyebrow">Gallery</p>
      <h1>Screenshots from my projects</h1>
      <p className="lead">{gallery.length} screenshots: {siteCount} from sites I built on my own, {schoolCount} from school projects and {fixCount} from the Sample Fix. Select a picture to see it larger.</p>
      <div className="filters" role="group" aria-label="Screenshot categories">
        {galleryCategories.map(({ value, label }) =>
          <button type="button" key={value} aria-pressed={category === value} onClick={() => setCategory(value)}>{label}</button>)}
      </div>
      <p role="status">Showing {showAll ? visible.length : Math.min(visible.length, 12)} of {gallery.length} screenshots</p>
      <Gallery items={showAll ? visible : visible.slice(0, 12)} onOpen={setOpenId} />
      {!showAll && visible.length > 12 ? <button type="button" className="button button--secondary gallery__more" onClick={() => setShowAll(true)}>Show all {visible.length} screenshots</button> : null}
    </section>
    <FinalCta />
    <Modal isOpen={openItem !== null} onClose={() => setOpenId(null)} title={openItem ? openItem.alt : ''} className="modal--dark">
      {openItem ? <figure className="preview">
        <img src={assetUrl(openItem.src)} alt={openItem.alt} width={openItem.width} height={openItem.height} />
        <figcaption>{openItem.caption} <a href={openItem.href}>{openItem.linkLabel}</a></figcaption>
      </figure> : null}
      <div className="actions preview__nav">
        <button type="button" onClick={() => step(-1)}>Previous picture</button>
        <button type="button" onClick={() => step(1)}>Next picture</button>
      </div>
    </Modal>
  </>
}
