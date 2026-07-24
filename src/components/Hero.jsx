import Pill from './Pill.jsx'
import { hero } from '../data/site.js'

/**
 * The headline arrives word by word — a short page-load sequence rather than
 * scattered effects. Everything else in the hero stays still.
 */
export default function Hero() {
  return (
    <section id="top" className="shell pb-10 pt-10 sm:pb-14 sm:pt-16 lg:pb-[72px] lg:pt-[7rem]">
      <h1 className="heading-xl text-[clamp(2.25rem,7.1vw,8.5rem)] leading-[1.02] sm:leading-[0.86]">
        {(() => {
          let order = 0
          return hero.headline.split('\n').map((line, lineIndex) => (
            <span key={line}>
              {lineIndex > 0 && <br aria-hidden="true" className="sm:hidden" />}
              {line.split(' ').map((word) => {
                const delay = order++ * 90
                return (
                  <span key={word} className="inline-block overflow-hidden pb-[0.06em] align-bottom">
                    <span className="inline-block animate-rise" style={{ animationDelay: `${delay}ms` }}>
                      {word}
                      {'\u00A0'}
                    </span>
                  </span>
                )
              })}
            </span>
          ))
        })()}
      </h1>

      <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-5 sm:mt-9">
        <p
          className="animate-rise text-[clamp(12px,0.85vw,16px)] leading-[1.35] text-stone"
          style={{ animationDelay: '320ms' }}
        >
          {hero.kicker.split('\n').map((line, i) => (
            <span key={line} className="inline sm:block">
              {i > 0 ? ' ' : ''}
              {line}
            </span>
          ))}
        </p>
        <div className="w-full animate-rise sm:w-auto" style={{ animationDelay: '420ms' }}>
          <Pill href="#cars" tone="adaptive" size="cta" arrow block>
            {hero.cta}
          </Pill>
        </div>
      </div>
    </section>
  )
}
