import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * One set of photographs, two behaviours.
 *
 * Mobile follows the frames: a swipeable strip with pagination dots and a
 * thumbnail row. From `sm` up the very same figures become the lead-plus-cluster
 * grid, so no image is duplicated in the markup.
 */
export default function Gallery({ lead, frames }) {
  const slides = [lead, ...frames]
  const stripRef = useRef(null)
  const [active, setActive] = useState(0)

  const goTo = useCallback((index) => {
    const strip = stripRef.current
    if (!strip) return
    strip.scrollTo({ left: strip.clientWidth * index, behavior: 'smooth' })
  }, [])

  useEffect(() => {
    const strip = stripRef.current
    if (!strip) return undefined
    let frame
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        setActive(Math.round(strip.scrollLeft / strip.clientWidth))
      })
    }
    strip.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      strip.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section aria-label="Photographs" className="mt-6 sm:mt-8 lg:mt-10">
      <div
        ref={stripRef}
        className="flex snap-x snap-mandatory items-start gap-px overflow-x-auto sm:items-stretch [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
          sm:grid sm:aspect-[1920/696] sm:grid-cols-[1.79fr_1.2fr_1fr] sm:overflow-visible"
      >
        {slides.map((slide, i) => (
          <figure
            key={slide.alt}
            className={`group relative aspect-[5/4] w-full min-w-full shrink-0 snap-center overflow-hidden
              bg-panelDeep sm:aspect-auto sm:w-auto sm:min-w-0 ${i === 0 ? 'sm:row-span-2' : ''}`}
          >
            <img
              src={slide.src}
              alt={slide.alt}
              loading={i === 0 ? 'eager' : 'lazy'}
              decoding="async"
              style={slide.position ? { objectPosition: slide.position } : undefined}
              className="h-full w-full object-cover transition-transform duration-[1400ms] ease-soft group-hover:scale-[1.04]"
            />
          </figure>
        ))}
      </div>

      {/* Mobile-only controls */}
      <div className="shell sm:hidden">
        <div className="mt-4 flex items-center justify-center gap-2">
          {slides.map((slide, i) => (
            <button
              key={`dot-${slide.alt}`}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show photograph ${i + 1} of ${slides.length}`}
              aria-current={active === i}
              className={`h-1.5 rounded-full transition-all duration-300 ease-soft ${
                active === i ? 'w-5 bg-ink' : 'w-1.5 bg-ink/25'
              }`}
            />
          ))}
        </div>

        <ul className="mt-4 flex gap-2">
          {slides.map((slide, i) => (
            <li key={`thumb-${slide.alt}`} className="flex-1">
              <button
                type="button"
                onClick={() => goTo(i)}
                tabIndex={-1}
                aria-hidden="true"
                className={`block aspect-[4/3] w-full overflow-hidden rounded-md bg-panelDeep transition-opacity
                  duration-300 ${active === i ? 'opacity-100 ring-1 ring-ink' : 'opacity-55'}`}
              >
                <img src={slide.src} alt="" loading="lazy" className="h-full w-full object-cover" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
