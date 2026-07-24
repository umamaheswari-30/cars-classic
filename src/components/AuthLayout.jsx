import Reveal from './Reveal.jsx'

/**
 * Shared chrome for the account pages: the form on paper, a full-bleed
 * photograph alongside it. Same full-bleed instinct as the car grid, so these
 * pages read as part of the site rather than a bolted-on template.
 */
export default function AuthLayout({ title, intro, image, imageAlt, caption, children, aside }) {
  return (
    <section id="top" className="lg:grid lg:min-h-[calc(100vh-76px)] lg:grid-cols-[1.05fr_1fr]">
      {/* Compact banner for phones/tablets, since the full-bleed photo is desktop-only. */}
      <figure className="relative h-48 w-full overflow-hidden bg-panelDeep sm:h-60 lg:hidden">
        <img src={image} alt={imageAlt} className="absolute inset-0 h-full w-full object-cover" />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
        />
        {caption && (
          <figcaption className="absolute inset-x-0 bottom-0 p-5 text-[13px] text-white/85">
            {caption}
          </figcaption>
        )}
      </figure>

      <div className="shell flex flex-col justify-center py-10 sm:py-14 lg:max-w-none lg:py-20 lg:pl-16 lg:pr-14">
        <div className="w-full lg:max-w-[520px]">
          <Reveal>
            <h1 className="heading-xl text-[clamp(2.1rem,4.6vw,4.4rem)]">{title}</h1>
            {intro && (
              <p className="mt-4 max-w-[42ch] text-[clamp(13px,0.9vw,17px)] leading-[1.7] text-stone">
                {intro}
              </p>
            )}
          </Reveal>

          <Reveal delay={120} className="mt-9 sm:mt-10">
            {children}
          </Reveal>

          {aside && (
            <Reveal delay={200} className="mt-8">
              {aside}
            </Reveal>
          )}
        </div>
      </div>

      {/* The photograph is decoration on small screens, so it is dropped there. */}
      <figure className="relative hidden overflow-hidden bg-panelDeep lg:block">
        <img
          src={image}
          alt={imageAlt}
          className="absolute inset-0 h-full w-full object-cover motion-safe:animate-[page_1.2s_cubic-bezier(0.22,1,0.36,1)_both]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/70 via-black/25 to-transparent"
        />
        {caption && (
          <figcaption className="absolute inset-x-0 bottom-0 p-10 text-[clamp(13px,0.9vw,17px)] text-white/85">
            {caption}
          </figcaption>
        )}
      </figure>
    </section>
  )
}
