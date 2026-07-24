import { brand } from '../data/site.js'
import Pill from './Pill.jsx'
import { useContactDialog } from './ContactDialog.jsx'
import Reveal from './Reveal.jsx'
import map from '../assets/images/showroom-map.jpg'

/**
 * Home section and Contacts page from one component.
 *
 * The contacts page reorders on mobile exactly as the frames do — title, map,
 * then a "Where to find us" block — while on desktop that same contact block
 * moves up beside the title. CSS `order` plus explicit grid placement does the
 * move, so the phone, address and button exist only once in the markup.
 */
export default function Location({ as = 'section', heading = 'Where\nto find us' }) {
  const openDialog = useContactDialog()
  const tel = brand.showroomPhone.replace(/[^+\d]/g, '')
  const isPage = as === 'page'

  const lines = (text) =>
    text.split('\n').map((line) => (
      <span key={line} className="block">
        {line}
      </span>
    ))

  return (
    <section
      id="contacts"
      className={`scroll-mt-24 ${isPage ? 'pt-10 sm:pt-14 lg:pt-[104px]' : 'pt-20 sm:pt-24 lg:pt-28'}`}
    >
      <div className="shell">
        <div className="flex flex-col sm:grid sm:grid-cols-2 sm:items-start sm:gap-8">
          <Reveal className="order-1 sm:order-none sm:col-start-1 sm:row-start-1">
            {isPage ? (
              <h1 className="heading-xl text-[clamp(2.1rem,5.6vw,6.8rem)]">{lines(heading)}</h1>
            ) : (
              <h2 className="heading-xl text-[clamp(2.1rem,5.9vw,7.1rem)]">{lines(heading)}</h2>
            )}
          </Reveal>

          <Reveal
            delay={160}
            className={`order-2 mt-8 sm:order-none sm:col-span-2 sm:row-start-2 sm:mt-12 ${
              isPage ? '' : 'sm:mt-12'
            }`}
          >
            <a
              href="https://maps.google.com/?q=161+Trumpeter+Ave+Soldotna+Alaska"
              target="_blank"
              rel="noreferrer"
              className="group -mx-4 block overflow-hidden sm:mx-0"
            >
              <img
                src={map}
                alt={`Map showing the ${brand.name} showroom`}
                loading="lazy"
                decoding="async"
                className="h-[260px] w-full object-cover transition-transform duration-[1400ms] ease-soft
                  group-hover:scale-[1.03] sm:h-[320px] lg:aspect-[2.56/1] lg:h-auto"
              />
            </a>
          </Reveal>

          <Reveal
            delay={120}
            className="order-3 mt-8 sm:order-none sm:col-start-2 sm:row-start-1 sm:mt-0 sm:w-fit
              sm:justify-self-end lg:pt-5"
          >
            {/* The frames only name this block on the contacts page, and only on mobile. */}
            {isPage && (
              <h2 className="heading-xl mb-5 text-[clamp(2.1rem,8vw,2.6rem)] sm:hidden">
                {lines('Where\nto find us')}
              </h2>
            )}

            <a
              href={`tel:${tel}`}
              className="font-display text-[18px] font-bold tracking-[-0.02em] transition-opacity
                duration-300 hover:opacity-60 sm:text-[clamp(20px,1.6vw,30px)]"
            >
              {brand.showroomPhone}
            </a>
            <address className="mt-2 not-italic text-[14px] text-stone sm:mt-3 sm:text-[clamp(13px,0.9vw,17px)]">
              {brand.address}
            </address>

            <div className="mt-6 sm:mt-12">
              <Pill
                onClick={openDialog}
                tone={isPage ? 'solid' : 'adaptive'}
                size="cta"
                block
                className={`sm:min-w-[283px] ${
                  isPage ? 'sm:h-[48px] sm:px-7 sm:text-[clamp(13px,0.85vw,15px)]' : 'sm:h-[48px]'
                }`}
              >
                Submit your application
              </Pill>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
