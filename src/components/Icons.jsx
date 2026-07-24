export function ArrowUpRight({ className = '' }) {
  return (
    <svg
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      className={`h-3 w-3 shrink-0 ${className}`}
    >
      <path
        d="M2.5 9.5 9.5 2.5M4 2.5h5.5V8"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function PlusMinus({ open = false, className = '' }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={`h-5 w-5 ${className}`}>
      <path d="M10 3.5v13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"
        className={`origin-center transition-transform duration-500 ease-soft ${open ? 'scale-y-0' : 'scale-y-100'}`} />
      <path d="M3.5 10h13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"
        className={`origin-center transition-transform duration-500 ease-soft ${open ? 'rotate-180' : ''}`} />
    </svg>
  )
}

export function Burger({ open = false }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-6 w-6">
      <path
        d="M4 8h16"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        className={`origin-center transition-transform duration-300 ease-soft ${open ? 'translate-y-[4px] rotate-45' : ''}`}
      />
      <path
        d="M4 16h16"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        className={`origin-center transition-transform duration-300 ease-soft ${open ? '-translate-y-[4px] -rotate-45' : ''}`}
      />
    </svg>
  )
}
