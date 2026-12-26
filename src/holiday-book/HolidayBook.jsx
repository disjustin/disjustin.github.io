import { useCallback, useEffect, useState } from 'react'
import { book } from './bookData'
import { photoUrl } from './photoUrl'
import { useSwipe } from './useSwipe'
import Lightbox, { Icon } from './Lightbox'

const { chapters } = book
const LAST_PAGE = chapters.length + 1

// Page 0 is the cover, 1..n are the chapters, and LAST_PAGE is the back cover.
const PAGE_IDS = ['', ...chapters.map((chapter) => chapter.id), 'the-end']
const PAGE_NAMES = ['Cover', ...chapters.map((chapter) => chapter.title), book.closing.title]

const pageFromHash = () => Math.max(0, PAGE_IDS.indexOf(window.location.hash.slice(1)))

function HolidayBook() {
  const [{ page, direction }, setView] = useState(() => ({ page: pageFromHash(), direction: 'forward' }))
  const [openPhoto, setOpenPhoto] = useState(null)

  const goTo = useCallback((getTarget) => {
    setView((current) => {
      const target = Math.min(LAST_PAGE, Math.max(0, getTarget(current.page)))
      if (target === current.page) return current
      return { page: target, direction: target > current.page ? 'forward' : 'back' }
    })
  }, [])
  const previous = useCallback(() => goTo((current) => current - 1), [goTo])
  const next = useCallback(() => goTo((current) => current + 1), [goTo])
  const swipe = useSwipe(previous, next)

  useEffect(() => {
    const handleHashChange = () => {
      setOpenPhoto(null)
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

    const neighbours = [chapters[page - 2], chapters[page]].filter(Boolean)
    neighbours.flatMap((chapter) => chapter.photos).forEach((photo) => {
      new Image().src = photoUrl(photo.file)
    })
  }, [page])

  useEffect(() => {
    if (openPhoto !== null) return
    const handleKeyDown = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
      if (e.key === 'ArrowLeft') previous()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [openPhoto, previous, next])

  const chapter = chapters[page - 1]

  return (
    <div className="table">
      <main className={`stage ${direction}`} {...swipe}>
        {page === 0 && <Cover onOpen={next} />}
        {chapter && <Spread key={chapter.id} chapter={chapter} page={page} onOpenPhoto={setOpenPhoto} />}
        {page === LAST_PAGE && <BackCover onRestart={() => goTo(() => 0)} />}
      </main>

      <nav className="controls" aria-label="Book pages">
        <button type="button" className="round-button" onClick={previous} disabled={page === 0} aria-label="Previous page">
          <Icon path="M15 5l-7 7 7 7" />
        </button>
        <ol className="page-markers">
          {PAGE_NAMES.map((name, index) => (
            <li key={name}>
              <button
                type="button"
                onClick={() => goTo(() => index)}
                aria-label={name}
                aria-current={index === page ? 'page' : undefined}
                title={name}
              />
            </li>
          ))}
        </ol>
        <button type="button" className="round-button" onClick={next} disabled={page === LAST_PAGE} aria-label="Next page">
          <Icon path="M9 5l7 7-7 7" />
        </button>
      </nav>
      <p className="visually-hidden" aria-live="polite">{PAGE_NAMES[page]}</p>

      {openPhoto !== null && chapter && (
        <Lightbox
          photos={chapter.photos}
          index={openPhoto}
          onChange={setOpenPhoto}
          onClose={() => setOpenPhoto(null)}
        />
      )}
    </div>
  )
}

function Cover({ onOpen }) {
  return (
    <section className="cover">
      <img
        className="cover-photo"
        src={photoUrl(book.cover.file)}
        alt={book.cover.alt}
        style={{ objectPosition: book.cover.position }}
      />
      <h1>{book.title}</h1>
      <p className="cover-subtitle">{book.subtitle}</p>
      <button type="button" className="text-button" onClick={onOpen}>Open the book</button>
      <p className="cover-note">{book.note}</p>
    </section>
  )
}

function Spread({ chapter, page, onOpenPhoto }) {
  const [lead, ...others] = chapter.photos

  return (
    <article className="spread">
      <div className="page page-left">
        <Photo photo={lead} onOpen={() => onOpenPhoto(0)} />
        <span className="folio" aria-hidden="true">{page * 2}</span>
      </div>
      <div className="page page-right">
        <header>
          <h2>{chapter.title}</h2>
          <p className="dateline">{chapter.date}, {chapter.location}</p>
          <p className="story">{chapter.story}</p>
        </header>
        {others.length > 0 && (
          <div className="photo-row">
            {others.map((photo, index) => (
              <Photo key={photo.file} photo={photo} onOpen={() => onOpenPhoto(index + 1)} />
            ))}
          </div>
        )}
        <span className="folio" aria-hidden="true">{page * 2 + 1}</span>
      </div>
    </article>
  )
}

function Photo({ photo, onOpen }) {
  return (
    <figure className="photo">
      <button type="button" onClick={onOpen} aria-label={`View full size: ${photo.alt}`}>
        <img src={photoUrl(photo.file)} alt={photo.alt} style={{ objectPosition: photo.position }} />
      </button>
      <figcaption>{photo.caption}</figcaption>
    </figure>
  )
}

function BackCover({ onRestart }) {
  return (
    <section className="cover back-cover">
      <h2>{book.closing.title}</h2>
      <p>{book.closing.message}</p>
      <button type="button" className="text-button" onClick={onRestart}>Back to the cover</button>
    </section>
  )
}

export default HolidayBook
