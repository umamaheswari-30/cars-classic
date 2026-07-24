import { cars, inventory } from '../data/site.js'
import CarCard from './CarCard.jsx'
import Pill from './Pill.jsx'
import Reveal from './Reveal.jsx'
import ghostCar from '../assets/images/cadillac-fleetwood.png'

function MoreCars() {
  return (
    <div className="group">
    {/* The frame paints this panel a flat #3A3C35 — sampled, not guessed. */}
    <article className="relative isolate flex aspect-[5/4] items-end overflow-hidden bg-ink sm:aspect-[16/9]">
      <img
        src={ghostCar}
        alt=""
        aria-hidden="true"
        loading="lazy"
        /* Sampled from the frame: the car occupies 59% of the panel width, inset 22%
           from the left and 28% from the top, wholly inside the panel.
           Positioned by edges rather than by a centring transform, because the
           drift keyframes set `transform` outright and would discard it. */
        className="pointer-events-none absolute left-[22%] top-[28%] w-[59%] opacity-[0.35]
          transition-opacity duration-700 ease-soft motion-safe:animate-drift
          group-hover:opacity-[0.46]"
      />

      <div className="relative flex flex-wrap items-center gap-2 p-4 sm:p-5 lg:p-6">
        <Pill href="#/cars" tone="light" size="sm" arrow className="hidden sm:inline-flex">
          All cars
        </Pill>
        <span className="inline-flex h-[35px] items-center rounded-full border border-white/45 px-4 text-[13px] text-white/90 sm:h-8 sm:px-3.5 sm:text-[11px]">
          {inventory.remaining} more cars
        </span>
      </div>
    </article>

    {/* On mobile the frames move this out below the panel, full width. */}
    <div className="px-4 pt-4 sm:hidden">
      <Pill href="#/cars" tone="outline" size="cta" arrow block>
        All cars
      </Pill>
    </div>
    </div>
  )
}

export default function CarGallery() {
  return (
    <section id="cars" aria-label="Cars for sale" className="scroll-mt-20">
      <div className="grid grid-cols-1 gap-10 bg-paper sm:grid-cols-2 sm:gap-px">
        {cars.map((car, i) => (
          <Reveal key={car.id} delay={(i % 2) * 90}>
            <CarCard car={car} priority={i < 2} />
          </Reveal>
        ))}
        <Reveal delay={90}>
          <MoreCars />
        </Reveal>
      </div>
    </section>
  )
}
