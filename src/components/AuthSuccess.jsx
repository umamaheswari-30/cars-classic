/** Shared confirmation panel — the tick draws itself in, then the copy rises. */
export default function AuthSuccess({ title, body, action }) {
  return (
    <div className="animate-page">
      <span className="grid h-12 w-12 place-items-center rounded-full border border-ink/25">
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6">
          <path
            d="M5 12.5l4.2 4.2L19 7"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength="32"
            strokeDasharray="32"
            className="animate-draw motion-reduce:animate-none motion-reduce:[stroke-dashoffset:0]"
          />
        </svg>
      </span>

      <p className="mt-6 font-display text-[clamp(18px,1.5vw,26px)] font-bold tracking-[-0.02em]">{title}</p>
      <p className="mt-3 max-w-[46ch] text-[clamp(13px,0.9vw,17px)] leading-[1.7] text-stone">{body}</p>
      {action && <div className="mt-8">{action}</div>}
    </div>
  )
}
