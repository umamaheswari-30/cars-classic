import Pill from './Pill.jsx'
import Reveal from './Reveal.jsx'

/** The about frame: an oversized question on the left, the answer on the right. */
export default function StoryIntro({ story }) {
  return (
    <section id="top" className="shell pt-10 sm:pt-14 lg:pt-[104px]">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="flex flex-col justify-between">
          <Reveal>
            <h1 className="font-display text-[clamp(2.5rem,7.1vw,8.5rem)] font-extrabold leading-[1] tracking-[-0.035em]">
              {story.heading.split('\n').map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>
          </Reveal>

          <Reveal delay={200} className="mt-10 lg:mt-0">
            <Pill
              href="#faq"
              tone="solid"
              size="cta"
              className="w-full sm:h-[42px] sm:max-w-[297px] sm:px-6 sm:text-[clamp(13px,0.85vw,15px)]"
            >
              {story.cta}
            </Pill>
          </Reveal>
        </div>

        <Reveal delay={120} className="lg:pt-3">
          <p className="text-[clamp(13px,0.9vw,17px)] text-stone">{story.lead}</p>
          <div className="mt-6 space-y-5 text-[clamp(13px,0.9vw,17px)] leading-[1.75] text-ink/85">
            {story.body.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
