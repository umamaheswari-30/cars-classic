import { useEffect, useRef, useState } from 'react'
import useReducedMotion from './useReducedMotion.js'

const easeOut = (t) => 1 - Math.pow(1 - t, 3)

/**
 * Counts from zero to `target` the first time the element is scrolled into
 * view. Returns [ref, displayValue]. Jumps straight to the target under
 * reduced motion, so the number is never withheld.
 */
export default function useCountUp(target, duration = 1400) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const [value, setValue] = useState(reduced ? target : 0)

  useEffect(() => {
    const node = ref.current
    if (reduced || !node || typeof IntersectionObserver === 'undefined') {
      setValue(target)
      return undefined
    }

    let frame
    let observer

    const run = (startedAt) => {
      const tick = (now) => {
        const progress = Math.min((now - startedAt) / duration, 1)
        setValue(Math.round(easeOut(progress) * target))
        if (progress < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }

    observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        run(performance.now())
      },
      { threshold: 0.4 },
    )

    observer.observe(node)
    return () => {
      observer?.disconnect()
      if (frame) cancelAnimationFrame(frame)
    }
  }, [target, duration, reduced])

  return [ref, value]
}
