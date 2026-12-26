import { useEffect, useRef } from 'react'
import { photoUrl } from './photoUrl'
import { useSwipe } from './useSwipe'

function Lightbox({ photos, index, onChange, onClose }) {
  const dialogRef = useRef(null)
  const photo = photos[index]
  const step = (delta) => onChange((index + delta + photos.length) % photos.length)
  const swipe = useSwipe(() => step(-1), () => step(1))
  const close = () => dialogRef.current.close()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog.open) dialog.showModal()
  }, [])

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') step(-1)
    if (e.key === 'ArrowRight') step(1)
  }

  const handleBackdropClick = (e) => {
    if (!e.target.closest('button, img, figcaption')) close()
  }

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-label="Full-size photo"
      onClose={onClose}
      onKeyDown={handleKeyDown}
      onClick={handleBackdropClick}
      {...swipe}
    >
      <figure>
        <img key={photo.file} src={photoUrl(photo.file)} alt={photo.alt} />
        <figcaption aria-live="polite">
          {photo.caption}
          <span className="lightbox-count">
            {index + 1} of {photos.length}
          </span>
        </figcaption>
      </figure>
      <button type="button" className="round-button lightbox-close" onClick={close} aria-label="Close photo">
        <Icon path="M6 6l12 12M18 6L6 18" />
      </button>
      {photos.length > 1 && (
        <>
          <button type="button" className="round-button lightbox-prev" onClick={() => step(-1)} aria-label="Previous photo">
            <Icon path="M15 5l-7 7 7 7" />
          </button>
          <button type="button" className="round-button lightbox-next" onClick={() => step(1)} aria-label="Next photo">
            <Icon path="M9 5l7 7-7 7" />
          </button>
        </>
      )}
    </dialog>
  )
}

export function Icon({ path }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={path} />
    </svg>
  )
}

export default Lightbox
