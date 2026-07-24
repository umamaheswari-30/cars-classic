import { ArrowUpRight } from './Icons.jsx'

const tones = {
  light:
    'bg-paper text-ink hover:bg-ink hover:text-paper',
  outline:
    'border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-paper',
  ghost:
    'border border-white/45 text-white hover:border-white hover:bg-white hover:text-ink',
  solid:
    'bg-ink text-paper hover:bg-panelDeep',
  // The card's Rent button: filled and full width on mobile, light pill on the image above sm.
  cardRent:
    'border border-transparent bg-ink text-paper hover:bg-panelDeep sm:bg-paper sm:text-ink ' +
    'sm:hover:bg-ink sm:hover:text-paper',
  // Mobile frames fill this button; from sm up it is the outlined pill.
  adaptive:
    'border border-transparent bg-ink text-paper hover:bg-panelDeep sm:border-ink/25 sm:bg-transparent ' +
    'sm:text-ink sm:hover:border-ink sm:hover:bg-ink sm:hover:text-paper',
}

const sizes = {
  sm: 'h-8 px-3.5 text-[11px] gap-1.5',
  md: 'h-10 px-5 text-[13px] gap-2',
  lg: 'h-12 px-6 text-sm gap-2.5',
  // The mobile call-to-action height from the frames, settling to `md` above sm.
  cta: 'h-12 px-6 text-[14px] gap-2 sm:h-10 sm:px-5 sm:text-[13px]',
}

/**
 * The one button in the system. Renders as <a> when `href` is given.
 * `arrow` adds the north-east arrow used throughout the Figma file.
 */
export default function Pill({
  as,
  href,
  children,
  tone = 'light',
  size = 'md',
  arrow = false,
  block = false,
  pending = false,
  className = '',
  ...rest
}) {
  const Tag = as || (href ? 'a' : 'button')
  const width = block ? 'w-full justify-center sm:w-auto' : ''

  return (
    <Tag
      href={href}
      className={`group inline-flex select-none items-center justify-center rounded-full font-medium
        transition-[background-color,color,border-color,transform] duration-300 ease-soft
        active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-70
        ${tones[tone]} ${sizes[size]} ${width} ${className}`}
      aria-busy={pending || undefined}
      {...rest}
    >
      {pending && (
        <svg viewBox="0 0 16 16" aria-hidden="true" className="h-4 w-4 animate-spin motion-reduce:animate-none">
          <circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" />
          <path d="M8 1.5A6.5 6.5 0 0 1 14.5 8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )}
      <span className="whitespace-nowrap">{children}</span>
      {arrow && !pending && (
        <ArrowUpRight className="transition-transform duration-300 ease-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      )}
    </Tag>
  )
}
