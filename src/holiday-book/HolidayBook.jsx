import { useCallback, useEffect, useRef, useState } from 'react'
import { book } from './bookData'
import { photoUrl } from './photoUrl'
import { useSwipe } from './useSwipe'
import Lightbox, { Icon } from './Lightbox'

// Page 0 is the cover, 1..n are the photo pages, and BACK_COVER has no photo.
const photos = [book.cover, ...book.pages]
const LAST_PHOTO = photos.length - 1
const BACK_COVER = photos.length

const PAGE_IDS = [
  '',
  ...book.pages.map((photo) => photo.file.replace(/^\d+-|\.\w+$/g, '')),
  'back-cover',
]

const pageFromHash = () => Math.max(0, PAGE_IDS.indexOf(window.location.hash.slice(1)))

const pageName = (page) => {
  if (page === 0) return 'Cover'
  if (page === BACK_COVER) return 'Back cover'
  return `${page} / ${LAST_PHOTO}`
}

function HolidayBook() {
  const [{ page, direction }, setView] = useState(() => ({ page: pageFromHash(), direction: 'forward' }))
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const lastPage = lightboxOpen ? LAST_PHOTO : BACK_COVER

  const goTo = useCallback((getTarget) => {
    setView((current) => {
      const target = getTarget(current.page)
      if (target === current.page) return current
      return { page: target, direction: target > current.page ? 'forward' : 'back' }
    })
  }, [])
  const previous = useCallback(() => goTo((current) => Math.max(0, current - 1)), [goTo])
  const next = useCallback(() => goTo((current) => Math.min(lastPage, current + 1)), [goTo, lastPage])
  const stageRef = useRef(null)
  const swipe = useSwipe(stageRef, previous, next)

  useEffect(() => {
    const handleHashChange = () => {
      setLightboxOpen(false)
      goTo(pageFromHash)
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [goTo])

  useEffect(() => {
    const { pathname, search } = window.location
    const hash = PAGE_IDS[page] && `#${PAGE_IDS[page]}`
    window.history.replaceState(null, '', pathname + search + hash)
    window.scrollTo(0, 0)

    const neighbours = [photos[page + 1], photos[page - 1]].filter(Boolean)
    neighbours.forEach((photo) => {
      new Image().src = photoUrl(photo.file)
    })
  }, [page])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
      if (e.key === 'ArrowLeft') previous()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [previous, next])

  const photo = photos[page]
  const openLightbox = () => setLightboxOpen(true)

  return (
    <div className="book">
      <main ref={stageRef} className={`stage ${direction}`} {...swipe}>
        {page === 0 && <Cover onOpenPhoto={openLightbox} onStart={next} />}
        {page > 0 && photo && <PhotoPage key={photo.file} photo={photo} onOpenPhoto={openLightbox} />}
        {page === BACK_COVER && <BackCover onRestart={() => goTo(() => 0)} />}
      </main>

      <nav className="controls" aria-label="Book pages">
        <button type="button" className="round-button" onClick={previous} disabled={page === 0} aria-label="Previous page">
          <Icon path="M15 5l-7 7 7 7" />
        </button>
        <p className="page-number" aria-live="polite">{pageName(page)}</p>
        <button type="button" className="round-button" onClick={next} disabled={page === BACK_COVER} aria-label="Next page">
          <Icon path="M9 5l7 7-7 7" />
        </button>
      </nav>

      {lightboxOpen && photo && (
        <Lightbox
          photo={photo}
          count={`${page + 1} of ${photos.length}`}
          onPrevious={previous}
          onNext={next}
          isFirst={page === 0}
          isLast={page === LAST_PHOTO}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </div>
  )
}

function Cover({ onOpenPhoto, onStart }) {
  return (
    <section className="page portrait cover">
      <Photo photo={book.cover} onOpen={onOpenPhoto} />
      <div className="words">
        <h1>{book.title}</h1>
        <p className="caption">{book.cover.caption}</p>
        <button type="button" className="text-button" onClick={onStart}>Open the book</button>
      </div>
    </section>
  )
}

function PhotoPage({ photo, onOpenPhoto }) {
  return (
    <article className={`page ${photo.height > photo.width ? 'portrait' : 'landscape'}`}>
      <Photo photo={photo} onOpen={onOpenPhoto} />
      <div className="words">
        <h2 className="label">{photo.label}</h2>
        <p className="caption">{photo.caption}</p>
      </div>
    </article>
  )
}

function Photo({ photo, onOpen }) {
  return (
    <button
      type="button"
      className="photo"
      style={{ '--ratio': photo.width / photo.height }}
      onClick={onOpen}
      aria-label={`View full screen: ${photo.alt}`}
    >
      <img src={photoUrl(photo.file)} width={photo.width} height={photo.height} alt={photo.alt} />
    </button>
  )
}

function BackCover({ onRestart }) {
  return (
    <section className="back-cover">
      <h2>{book.title}</h2>
      <button type="button" className="text-button" onClick={onRestart}>Back to the cover</button>
    </section>
  )
}

export default HolidayBook
