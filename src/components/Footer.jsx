import { brand, footerColumns } from '../data/site.js'

export default function Footer() {
  const tel = brand.showroomPhone.replace(/[^+\d]/g, '')

  return (
    <footer className="mt-20 border-t border-hairline pt-10 sm:mt-24 lg:mt-28">
      <div className="shell">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <a href="#top" className="font-display text-[clamp(15px,1.35vw,26px)] font-bold tracking-[-0.01em]">
              {brand.name}
            </a>
            <p className="mt-5">
              <a
                href="#top"
                className="text-[clamp(13px,0.9vw,16px)] text-ink underline decoration-ink/40 underline-offset-4 transition-colors duration-300 hover:decoration-ink"
              >
                Privacy Policies
              </a>
            </p>
          </div>

          {footerColumns.map((column) => (
            <nav key={column.id} aria-label={column.title} className="md:col-span-2">
              <ul className="space-y-3">
                {column.links.map((link, i) => (
                  <li key={`${link.label}-${i}`}>
                    <a
                      href={link.href}
                      className="relative inline-block py-0.5 text-[clamp(13px,0.9vw,17px)] text-ink/85
                        transition-colors duration-300 hover:text-ink after:absolute after:bottom-0 after:left-0
                        after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-ink
                        after:transition-transform after:duration-300 after:ease-soft hover:after:origin-left
                        hover:after:scale-x-100"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="md:col-span-4 md:text-right">
            <a
              href={`tel:${tel}`}
              className="font-display text-[clamp(18px,1.5vw,28px)] font-bold tracking-[-0.02em] transition-opacity duration-300 hover:opacity-60"
            >
              {brand.showroomPhone}
            </a>
            <address className="mt-2 not-italic text-[clamp(13px,0.9vw,17px)] text-stone">{brand.address}</address>
          </div>
        </div>

        <p className="py-8 text-[clamp(11px,0.8vw,15px)] text-stone">
          © {brand.name} {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  )
}
