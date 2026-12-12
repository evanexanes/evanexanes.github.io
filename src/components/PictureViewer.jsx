/*
Program name : PictureViewer.jsx
Description  : Open page pictures full size in a dialog.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-12

History
Date          Description                       Programmer name
2026-12-12    Initial Implementation            EPPE
*/

import { useState } from 'react'
import Modal from './Modal'
import { assetUrl } from '../utils/assetUrl'

// A page picture that is also the button for its full-size view.
export function ZoomPicture({ onOpen, src, alt, ...image }) {
  return <button type="button" className="zoom" aria-label={'Open full size: ' + alt} onClick={onOpen}>
    <img src={assetUrl(src)} alt={alt} {...image} />
  </button>
}

// One dialog for a page's set of pictures; `open(position)` shows one of them.
export function useViewer(pictures) {
  const [position, setPosition] = useState(null)
  const picture = position === null ? null : pictures[position]
  const count = pictures.length
  // Stepping past either end goes round to the other.
  const step = change => setPosition(current => (current + change + count) % count)
  const handleKey = event => {
    if (count < 2) return
    if (event.key === 'ArrowLeft') step(-1)
    if (event.key === 'ArrowRight') step(1)
  }
  const viewer = <Modal isOpen={picture !== null} onClose={() => setPosition(null)} title="Full-size picture" className="modal--viewer">
    {picture ? <div className="viewer" onKeyDown={handleKey}>
      <img src={assetUrl(picture.src)} alt={picture.alt} width={picture.width} height={picture.height} />
      <div className="actions viewer__bar">
        {count > 1 ? <>
          <button type="button" onClick={() => step(-1)}>Previous</button>
          <p role="status">{position + 1} of {count}</p>
          <button type="button" onClick={() => step(1)}>Next</button>
        </> : null}
        <a href={assetUrl(picture.src)}>Open the image file</a>
      </div>
    </div> : null}
  </Modal>
  return { open: setPosition, viewer }
}
