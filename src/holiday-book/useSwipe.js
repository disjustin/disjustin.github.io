import { useEffect, useRef } from 'react'

const MIN_DISTANCE = 50

export function useSwipe(elementRef, onPrevious, onNext) {
  const start = useRef(null)

  // Chrome ignores the first tap after a fast flick unless the page claims the
  // drag. React's touchmove listeners are passive, so they can't do that.
  useEffect(() => {
    const element = elementRef.current
    const claimHorizontalDrag = (e) => {
      if (!start.current || !e.cancelable || e.touches.length !== 1) return
      const dx = e.touches[0].clientX - start.current.x
      const dy = e.touches[0].clientY - start.current.y
      if (Math.abs(dx) > Math.abs(dy)) e.preventDefault()
    }
    element.addEventListener('touchmove', claimHorizontalDrag, { passive: false })
    return () => element.removeEventListener('touchmove', claimHorizontalDrag)
  }, [elementRef])

  return {
    onTouchStart: (e) => {
      // A second finger means pinch-to-zoom, and dragging a zoomed-in photo
      // pans it. Neither is a page turn.
      const zoomed = window.visualViewport?.scale > 1.01
      start.current =
        e.touches.length === 1 && !zoomed ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null
    },
    onTouchEnd: (e) => {
      if (!start.current) return
      const dx = e.changedTouches[0].clientX - start.current.x
      const dy = e.changedTouches[0].clientY - start.current.y
      start.current = null
      if (Math.abs(dx) < MIN_DISTANCE || Math.abs(dx) < Math.abs(dy) * 1.5) return
      if (dx > 0) onPrevious()
      else onNext()
    },
    onTouchCancel: () => {
      start.current = null
    },
  }
}
