import Pill from './Pill.jsx'

/**
 * One card, two layouts from a single block of markup: on mobile the caption
 * sits under the photograph on paper with a full-width Rent button, and from
 * `sm` up the same caption is absolutely positioned over the image in white.
 */
export default function CarCard({ car, priority = false }) {
  return (
    <article className="group relative isolate">
      <div className="relative aspect-[5/4] overflow-hidden bg-panelDeep sm:aspect-[16/9]">
        <img
          src={car.image}
          alt={car.alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-soft group-hover:scale-[1.06]"
        />

        {/* Legibility wash — only needed once the caption sits on the image. */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 hidden h-3/5 bg-gradient-to-t from-black/75 via-black/25
            to-transparent opacity-90 transition-opacity duration-500 ease-soft group-hover:opacity-100 sm:block"
        />
      </div>

      <div
        className="px-4 pt-4 sm:absolute sm:inset-x-0 sm:bottom-0 sm:px-5 sm:pb-5 sm:pt-0 sm:text-white
          sm:transition-transform sm:duration-500 sm:ease-soft sm:group-hover:-translate-y-1 lg:px-6 lg:pb-6"
      >
        <p className="text-[13px] font-medium text-stone sm:text-[clamp(11px,0.8vw,15px)] sm:text-white/85">
          {car.price}
        </p>

        <h3 className="mt-1 font-display text-[20px] font-semibold tracking-[-0.02em] sm:text-[clamp(18px,1.65vw,31px)]">
          <a
            href="#/car"
            className="transition-opacity duration-300 hover:opacity-80"
            aria-label={`View the ${car.name}`}
          >
            {car.name}
          </a>
        </h3>

        <div className="mt-4 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-2">
          <span
            className="order-1 inline-flex h-[35px] items-center self-start rounded-full border border-ink/25
              px-4 text-[13px] text-ink sm:order-2 sm:h-8 sm:self-auto sm:border-white/45 sm:px-3.5
              sm:text-[11px] sm:text-white/90"
          >
            {car.mileage}
          </span>

          <Pill
            href="#/car"
            tone="cardRent"
            size="cta"
            arrow
            block
            className="order-2 sm:order-1 sm:h-8 sm:px-3.5 sm:text-[11px]"
          >
            Rent
          </Pill>
        </div>
      </div>
    </article>
  )
}
