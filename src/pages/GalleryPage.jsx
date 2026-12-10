/*
Program name : GalleryPage.jsx
Description  : Filter the screenshot gallery and preview one picture.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Add gallery filter and preview    EPPE
*/

import { useMemo, useState } from 'react'
import Gallery from '../components/Gallery'
import Modal from '../components/Modal'
import FinalCta from '../components/FinalCta'
import { assetUrl } from '../utils/assetUrl'
import { gallery, galleryCategories, filterGallery } from '../data/gallery'

// Count each category once for the lead sentence.
const siteCount = gallery.filter(item => item.category === 'own-site').length
const schoolCount = gallery.filter(item => item.category === 'school').length

// Keep the chosen category and the open picture in page state.
export default function GalleryPage() {
  const [category, setCategory] = useState('all')
  const [openId, setOpenId] = useState(null)
  const visible = useMemo(() => filterGallery(gallery, category), [category])
  const openItem = gallery.find(item => item.id === openId) ?? null

  return <>
    <section className="page-stack">
      <p className="eyebrow">Gallery</p>
      <h1>Screenshots from my projects</h1>
      <p className="lead">{gallery.length} screenshots: {siteCount} from sites I built on my own and {schoolCount} from school projects. Select a picture to see it larger.</p>
      <div className="filters" role="group" aria-label="Screenshot categories">
        {galleryCategories.map(({ value, label }) =>
          <button type="button" key={value} aria-pressed={category === value} onClick={() => setCategory(value)}>{label}</button>)}
      </div>
      <p role="status">Showing {visible.length} of {gallery.length} screenshots</p>
      <Gallery items={visible} onOpen={setOpenId} />
    </section>
    <FinalCta />
    <Modal isOpen={openItem !== null} onClose={() => setOpenId(null)} title={openItem ? openItem.alt : ''}>
      {openItem ? <figure className="preview">
        <img src={assetUrl(openItem.src)} alt={openItem.alt} width={openItem.width} height={openItem.height} />
        <figcaption>{openItem.caption} <a href={openItem.href}>{openItem.linkLabel}</a></figcaption>
      </figure> : null}
    </Modal>
  </>
}
