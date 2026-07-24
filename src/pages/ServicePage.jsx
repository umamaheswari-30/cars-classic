import Pill from '../components/Pill.jsx'
import Reveal from '../components/Reveal.jsx'
import { useContactDialog } from '../components/ContactDialog.jsx'
import { services } from '../data/site.js'

/** One service, argued for: title, photograph, three paragraphs, one action. */
export default function ServicePage({ id }) {
  const openDialog = useContactDialog()
  const service = services.find((item) => item.id === id) || services[0]

  return (
    <section id="top" className="shell pt-10 sm:pt-14 lg:pt-[104px]">
      <Reveal>
        <h1 className="heading-xl text-[clamp(2.25rem,7vw,8.4rem)] uppercase">{service.title}</h1>
      </Reveal>

      <div className="mt-8 grid gap-10 lg:mt-12 lg:grid-cols-2 lg:gap-14">
        <Reveal>
          <figure className="group overflow-hidden rounded-2xl bg-panelDeep">
            <img
              src={service.image}
              alt={service.alt}
              decoding="async"
              className="aspect-[946/638] w-full object-cover transition-transform duration-[1400ms] ease-soft group-hover:scale-[1.04]"
            />
          </figure>
        </Reveal>

        <Reveal delay={120} className="flex flex-col">
          <div className="space-y-6 text-[clamp(13px,0.95vw,18px)] leading-[1.75] text-ink/85">
            {service.body.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-10 lg:mt-auto lg:pt-12">
            <Pill
              onClick={openDialog}
              tone="solid"
              size="cta"
              block
              className="sm:h-[48px] sm:px-8 sm:text-[clamp(13px,0.85vw,15px)]"
            >
              {service.cta}
            </Pill>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
