import { useEffect, useState } from 'react'
import { brand, nav } from '../data/site.js'
import { Burger } from './Icons.jsx'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock the page while the mobile sheet is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ease-soft ${
        scrolled ? 'bg-paper/85 shadow-[0_1px_0_rgba(58,60,53,0.1)] backdrop-blur-md' : 'bg-paper'
      }`}
    >
      <div
        className={`shell flex items-center justify-between gap-6 transition-[height] duration-500 ease-soft ${
          scrolled ? 'h-14 lg:h-[64px]' : 'h-16 lg:h-[76px]'
        }`}
      >
        <a
          href="#top"
          className="font-display text-[clamp(15px,1.35vw,26px)] font-bold tracking-[-0.01em]"
        >
          {brand.name}
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
          {nav.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="relative py-1 text-[clamp(13px,0.95vw,17px)] text-ink/80 transition-colors duration-300 hover:text-ink
                after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-right
                after:scale-x-0 after:bg-ink after:transition-transform after:duration-300 after:ease-soft
                hover:after:origin-left hover:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <a
            href="#/sign-in"
            className="relative hidden py-1 text-[clamp(13px,0.95vw,17px)] text-ink/80 transition-colors duration-300
              hover:text-ink after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-right
              after:scale-x-0 after:bg-ink after:transition-transform after:duration-300 after:ease-soft
              hover:after:origin-left hover:after:scale-x-100 lg:block"
          >
            Sign in
          </a>

          <a
            href={`tel:${brand.salesPhone.replace(/[^+\d]/g, '')}`}
            className="hidden text-[clamp(13px,0.95vw,17px)] text-ink transition-opacity duration-300 hover:opacity-60 sm:block"
          >
            {brand.salesPhone}
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="-mr-1 grid h-9 w-9 place-items-center rounded-full text-ink transition-colors duration-300 hover:bg-ink/5 lg:hidden"
          >
            <Burger open={open} />
          </button>
        </div>
      </div>

      {/* Mobile sheet */}
      <div
        id="mobile-nav"
        className={`overflow-hidden border-t border-hairline bg-paper transition-[max-height,opacity] duration-500 ease-soft lg:hidden ${
          open ? 'max-h-[32rem] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav aria-label="Mobile" className="shell flex flex-col py-2">
          {nav.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-hairline/70 py-4 font-display text-2xl font-semibold tracking-tight last:border-0"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#/sign-in"
            onClick={() => setOpen(false)}
            className="border-b border-hairline/70 py-4 font-display text-2xl font-semibold tracking-tight"
          >
            Sign in
          </a>
          <a
            href="#/sign-up"
            onClick={() => setOpen(false)}
            className="py-4 font-display text-2xl font-semibold tracking-tight text-stone"
          >
            Create account
          </a>
          <a
            href={`tel:${brand.salesPhone.replace(/[^+\d]/g, '')}`}
            className="py-4 text-sm text-stone sm:hidden"
          >
            {brand.salesPhone}
          </a>
        </nav>
      </div>
    </header>
  )
}
