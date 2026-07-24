import { aboutCopy, stats } from '../data/site.js'
import useCountUp from '../hooks/useCountUp.js'
import Reveal from './Reveal.jsx'
import cadillac from '../assets/images/cadillac-fleetwood.png'

/** Counts up to the figure once the circle is on screen. */
function StatValue({ value, className }) {
  const [ref, current] = useCountUp(Number(value))
  return (
    <span ref={ref} className={className}>
      {current.toLocaleString('en-US')}
    </span>
  )
}

export default function AboutNumbers({ showIntro = true, large = false }) {
  return (
    <section id="about" className="scroll-mt-20 overflow-hidden pt-20 sm:pt-24 lg:pt-32">
      <div className="shell">
        {showIntro && (
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-16">
          <Reveal className="lg:col-span-7" as="div">
            <h2 className="heading-xl text-[clamp(2.1rem,5.9vw,7.1rem)]">
              About us
              <br />
              in numbers
            </h2>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-5 lg:pt-3" as="div">
            <p className="max-w-[26em] text-[clamp(13px,0.9vw,17px)] leading-[1.6] text-stone">{aboutCopy}</p>
          </Reveal>
        </div>
        )}

        {/* Stat circles + the car that sits across them, exactly as in the frame. */}
        <div className="relative mt-14 sm:mt-16 lg:mt-20">
          {/* Three circles, each a third of the row and merely touching — never
              overlapping. The car is what crosses them, not the circles. */}
          <ul className="grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-3 sm:gap-2 lg:gap-3">
            {stats.map((stat, i) => (
              <Reveal
                as="li"
                key={stat.label}
                delay={i * 140}
                className="flex aspect-square w-full items-center justify-center rounded-full
                  border border-ink/20 text-center transition-[border-color,transform] duration-500 ease-soft
                  hover:-translate-y-1 hover:border-ink/45 sm:w-full sm:max-w-none"
              >
                <div className="relative -translate-y-[6%]">
                  <p className="flex items-baseline justify-center gap-1 font-display font-extrabold leading-none tracking-[-0.04em]">
                    <StatValue
                      value={stat.value}
                      className={
                        large ? 'text-[clamp(2.75rem,10.3vw,12.3rem)]' : 'text-[clamp(2.75rem,8vw,9.6rem)]'
                      }
                    />
                    {stat.suffix && (
                      <span className="text-[clamp(0.9rem,1.7vw,2rem)] font-semibold tracking-[-0.02em]">
                        {stat.suffix}
                      </span>
                    )}
                  </p>
                  <p className="mt-1.5 text-[clamp(13px,0.95vw,18px)] text-stone">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </ul>

          <Reveal
            delay={260}
            className="pointer-events-none relative z-10 mt-[-14%] flex justify-center sm:mt-[-13%]"
          >
            <img
              src={cadillac}
              alt="Restored pre-war Cadillac Fleetwood from the showroom collection"
              loading="lazy"
              decoding="async"
              className="w-[88%] max-w-[880px] drop-shadow-[0_28px_40px_rgba(58,60,53,0.16)]"
            />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
