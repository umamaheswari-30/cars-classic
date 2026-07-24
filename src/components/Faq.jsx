import { useState } from 'react'
import { faqs } from '../data/site.js'
import Pill from './Pill.jsx'
import { useContactDialog } from './ContactDialog.jsx'
import Reveal from './Reveal.jsx'
import { PlusMinus } from './Icons.jsx'

function FaqRow({ item, index, open, onToggle }) {
  const panelId = `faq-panel-${index}`
  const buttonId = `faq-button-${index}`

  return (
    <li className="border-b border-hairline">
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="group flex w-full items-start justify-between gap-6 py-5 text-left"
        >
          <span
            className={`text-[clamp(15px,1.1vw,20px)] font-medium leading-snug transition-colors duration-300 ${
              open ? 'text-ink' : 'text-ink/90 group-hover:text-ink'
            }`}
          >
            {item.q}
          </span>
          <span className="mt-0.5 text-ink/70 transition-colors duration-300 group-hover:text-ink">
            <PlusMinus open={open} />
          </span>
        </button>
      </h3>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-soft ${
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <p className="max-w-[62ch] pb-6 pr-10 text-[clamp(13px,0.9vw,17px)] leading-[1.7] text-stone">{item.a}</p>
        </div>
      </div>
    </li>
  )
}

export default function Faq() {
  const openDialog = useContactDialog()
  // The last question is open in the Figma frame, so it starts open here too.
  const [openIndex, setOpenIndex] = useState(faqs.length - 1)

  return (
    <section id="faq" className="scroll-mt-20 pt-20 sm:pt-24 lg:pt-28">
      <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-4">
          <h2 className="heading-xl text-[clamp(2.1rem,5.9vw,7.1rem)]">FAQ</h2>
          <div className="mt-6">
            <Pill onClick={openDialog} tone="outline" size="cta" arrow block>
              Ask a Question
            </Pill>
          </div>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-8">
          <ul className="border-t border-hairline">
            {faqs.map((item, i) => (
              <FaqRow
                key={item.q}
                item={item}
                index={i}
                open={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
              />
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
