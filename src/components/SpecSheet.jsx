import Pill from './Pill.jsx'
import { useContactDialog } from './ContactDialog.jsx'
import Reveal from './Reveal.jsx'

/**
 * Two rules, two columns: the numbers on the left, the prose on the right.
 * The spec pairs read down in two sub-columns, as in the frame.
 */
export default function SpecSheet({ car }) {
  const openDialog = useContactDialog()
  return (
    <section id="details" className="scroll-mt-24 pt-14 sm:pt-16 lg:pt-20">
      <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-14">
        <Reveal className="border-t border-hairline pt-7">
          <h2 className="font-display text-[clamp(20px,1.5vw,28px)] font-bold tracking-[-0.02em]">
            {car.name}
          </h2>

          <p className="mt-4">
            <span className="inline-flex h-[35px] items-center rounded-full border border-ink/25 px-4 text-[clamp(13px,0.85vw,15px)]">
              {car.price}
            </span>
          </p>

          <dl className="mt-10 grid grid-cols-1 gap-x-10 gap-y-0 sm:grid-cols-2 lg:mt-14">
            {car.specs.map((spec) => (
              <div
                key={spec.label}
                className="group flex items-baseline justify-between gap-6 border-b border-hairline/70 py-4
                  transition-colors duration-300 ease-soft hover:border-ink/40 sm:justify-start"
              >
                <dt
                  className="text-[clamp(13px,0.9vw,16px)] text-stone transition-colors duration-300
                    group-hover:text-ink sm:w-[9.5rem] sm:shrink-0"
                >
                  {spec.label}
                </dt>
                <dd className="text-[clamp(13px,0.9vw,16px)] font-semibold">{spec.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 lg:mt-14">
            <Pill
              onClick={openDialog}
              tone="solid"
              size="cta"
              className="w-full sm:h-[42px] sm:max-w-[297px] sm:px-6 sm:text-[clamp(13px,0.85vw,15px)]"
            >
              Rent
            </Pill>
          </div>
        </Reveal>

        <Reveal delay={120} className="border-t border-hairline pt-7">
          <h2 className="font-display text-[clamp(20px,1.5vw,28px)] font-bold tracking-[-0.02em]">
            About the car
          </h2>

          <p className="mt-7 text-[clamp(13px,0.9vw,17px)] text-stone">{car.stock}</p>

          <div className="mt-6 space-y-5 text-[clamp(13px,0.9vw,17px)] leading-[1.75] text-ink/85">
            {car.story.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
