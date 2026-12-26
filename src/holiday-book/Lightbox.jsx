import { useEffect, useRef } from 'react'
import { photoUrl } from './photoUrl'
import { useSwipe } from './useSwipe'

function Lightbox({ photo, count, onPrevious, onNext, isFirst, isLast, onClose }) {
  const dialogRef = useRef(null)
  const swipe = useSwipe(dialogRef, onPrevious, onNext)
  const close = () => dialogRef.current.close()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog.open) dialog.showModal()
  }, [])

  const handleBackdropClick = (e) => {
    if (!e.target.closest('button, img, figcaption')) close()
  }

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-label="Full-screen photo"
      onClose={onClose}
      onClick={handleBackdropClick}
      {...swipe}
    >
      <figure>
        <img key={photo.file} src={photoUrl(photo.file)} alt={photo.alt} />
        <figcaption aria-live="polite">{count}</figcaption>
      </figure>
      <button type="button" className="round-button lightbox-close" onClick={close} aria-label="Close photo">
        <Icon path="M6 6l12 12M18 6L6 18" />
      </button>
      <button type="button" className="round-button lightbox-prev" onClick={onPrevious} disabled={isFirst} aria-label="Previous photo">
        <Icon path="M15 5l-7 7 7 7" />
      </button>
      <button type="button" className="round-button lightbox-next" onClick={onNext} disabled={isLast} aria-label="Next photo">
        <Icon path="M9 5l7 7-7 7" />
      </button>
    </dialog>
  )
}

export function Icon({ path }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={path} />
    </svg>
  )
}

export default Lightbox
