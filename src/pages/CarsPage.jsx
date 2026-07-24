import CarCard from '../components/CarCard.jsx'
import Reveal from '../components/Reveal.jsx'
import { catalogue } from '../data/site.js'

/**
 * The whole floor: heading and a live count, then the same full-bleed 2-up grid
 * the home page uses. The count reads from the list so the two never disagree.
 */
export default function CarsPage() {
  return (
    <>
      <section id="top" className="shell pb-8 pt-10 sm:pt-14 lg:pb-10 lg:pt-[104px]">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-8">
          <Reveal>
            <h1 className="heading-xl text-[clamp(2.5rem,7vw,8.4rem)]">Our cars</h1>
          </Reveal>
          <Reveal delay={120}>
            <span
              className="inline-flex h-[42px] items-center justify-center rounded-full border border-ink/25
                px-6 text-[clamp(13px,0.85vw,15px)] lg:min-w-[155px] lg:px-8"
            >
              {catalogue.length} cars
            </span>
          </Reveal>
        </div>
      </section>

      <section aria-label="Every car for sale">
        <div className="grid grid-cols-1 gap-10 bg-paper sm:grid-cols-2 sm:gap-px">
          {catalogue.map((car, i) => (
            <Reveal key={car.id} delay={(i % 2) * 90}>
              <CarCard car={car} priority={i < 2} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
