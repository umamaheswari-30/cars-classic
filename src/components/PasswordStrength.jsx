/**
 * Four segments that fill as the password improves. The bar widths animate,
 * and the label is announced politely so it is not only a colour cue.
 */
const LEVELS = [
  { label: 'Too short', tone: 'bg-red-700' },
  { label: 'Weak', tone: 'bg-red-700' },
  { label: 'Fair', tone: 'bg-amber-600' },
  { label: 'Good', tone: 'bg-ink/60' },
  { label: 'Strong', tone: 'bg-ink' },
]

export function scorePassword(value) {
  if (!value || value.length < 8) return 0
  let score = 1
  if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score += 1
  if (/\d/.test(value)) score += 1
  if (/[^A-Za-z0-9]/.test(value)) score += 1
  if (value.length >= 14) score = Math.min(score + 1, 4)
  return Math.min(score, 4)
}

export default function PasswordStrength({ value }) {
  const score = scorePassword(value)
  const level = LEVELS[score]

  return (
    <div className="mt-3">
      <div className="flex gap-1.5" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="h-1 flex-1 overflow-hidden rounded-full bg-ink/12">
            <span
              className={`block h-full origin-left rounded-full transition-transform duration-500 ease-soft
                ${i < score ? `${level.tone} scale-x-100` : 'scale-x-0 bg-transparent'}`}
            />
          </span>
        ))}
      </div>
      <p className="mt-2 text-[12px] text-stone" aria-live="polite">
        {value ? `Password strength: ${level.label}` : 'Use at least 8 characters.'}
      </p>
    </div>
  )
}
