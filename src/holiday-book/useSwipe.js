import { useRef } from 'react'

const MIN_DISTANCE = 50

export function useSwipe(onPrevious, onNext) {
  const start = useRef(null)

  return {
    onTouchStart: (e) => {
      // A second finger means pinch-to-zoom, not a page turn.
      start.current =
        e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null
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
