/*
Program name : Gallery.jsx
Description  : Show screenshot tiles that open a larger preview.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Load small pictures in the grid   EPPE
*/

import { assetUrl } from '../utils/assetUrl'

// Each tile keeps the picture's own ratio; the caption link sits outside the button.
export default function Gallery({ items, onOpen }) {
  return <ul className="gallery">
    {items.map((item, position) =>
      <li key={item.id} className={item.height > item.width ? 'gallery__item gallery__item--tall' : 'gallery__item'}>
        <figure>
          <button type="button" className="gallery__open" aria-label={'Preview: ' + item.alt} onClick={() => onOpen(item.id)}>
            <img src={assetUrl(item.src.replace('gallery/', 'gallery/thumbs/'))} alt={item.alt} width={item.width} height={item.height} loading={position === 0 ? 'eager' : 'lazy'} decoding="async" />
          </button>
          <figcaption>{item.caption} <a href={item.href}>{item.linkLabel}</a></figcaption>
        </figure>
      </li>
    )}
  </ul>
}
