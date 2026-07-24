import { services } from '../data/site.js'
import Pill from './Pill.jsx'
import { useContactDialog } from './ContactDialog.jsx'
import Reveal from './Reveal.jsx'

/**
 * Used twice: as the home-page section (outline CTA) and as the services page
 * itself (solid CTA, heading promoted to h1). Same grid either way.
 */
export default function Services({ as = 'section', ctaTone = 'outline' }) {
  const openDialog = useContactDialog()
  const isPage = as === 'page'
  const Heading = isPage ? 'h1' : 'h2'

  return (
    <section
      id="services"
      className={`scroll-mt-24 ${isPage ? 'pt-10 sm:pt-14 lg:pt-[104px]' : 'pt-20 sm:pt-24 lg:pt-28'}`}
    >
      <div className="shell">
        <div className="flex flex-col items-stretch gap-6 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <Reveal>
            <Heading
              className={`heading-xl ${
                isPage ? 'text-[clamp(2.25rem,7.4vw,8.9rem)]' : 'text-[clamp(2.1rem,5.9vw,7.1rem)]'
              }`}
            >
              Services
            </Heading>
          </Reveal>
          <Reveal delay={120}>
            <Pill
              onClick={openDialog}
              tone={ctaTone === 'solid' ? 'solid' : 'adaptive'}
              size="cta"
              block
              className={ctaTone === 'solid' ? 'sm:h-[48px] sm:px-7 sm:text-[clamp(13px,0.85vw,15px)]' : ''}
            >
              Submit your application
            </Pill>
          </Reveal>
        </div>

        <ul className="mt-8 grid gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-6">
          {services.map((service, i) => (
            <Reveal as="li" key={service.id} delay={i * 120}>
              <a
                href={`#/services/${service.id}`}
                className="group relative isolate block aspect-square overflow-hidden rounded-2xl bg-panelDeep sm:aspect-[1176/1014]"
              >
                <img
                  src={service.image}
                  alt={service.alt}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-soft group-hover:scale-[1.06]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 via-black/25 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 p-5 lg:p-6">
                  <p className="text-[clamp(13px,1vw,19px)] font-semibold uppercase tracking-[0.02em] text-white">
                    {service.number} / {service.title}
                  </p>
                  <p
                    className="mt-1 max-w-[34ch] translate-y-1 text-[clamp(12px,0.85vw,16px)] leading-snug text-white/75
                      opacity-0 transition duration-500 ease-soft group-hover:translate-y-0
                      group-hover:opacity-100 motion-reduce:translate-y-0"
                  >
                    {service.blurb}
                  </p>
                </div>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
