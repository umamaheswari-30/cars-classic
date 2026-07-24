import { useId, useState } from 'react'

/**
 * The one text input in the system: label above, hairline underline below.
 * On focus a second rule sweeps in from the left over the hairline, which is
 * the same left-to-right gesture the nav and footer links use.
 */
export default function Field({
  label,
  type = 'text',
  value,
  onChange,
  error,
  hint,
  reveal = false,
  className = '',
  inputClassName = '',
  ...rest
}) {
  // useId yields ':r0:', which is a legal id but not a legal CSS selector — strip the colons
  // so these fields can be targeted by tests and stylesheets too.
  const id = `field-${useId().replace(/:/g, '')}`
  const [shown, setShown] = useState(false)
  const inputType = reveal && shown ? 'text' : type

  return (
    <div className={className}>
      <label htmlFor={id} className="block text-[14px] text-stone sm:text-[13px]">
        {label}
      </label>

      <div className="relative">
        <input
          id={id}
          type={inputType}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error || hint ? `${id}-note` : undefined}
          className={`peer mt-1.5 w-full border-b bg-transparent pb-2.5 text-[15px] text-ink outline-none
            transition-colors duration-300 placeholder:text-stone/60 sm:pb-2 sm:text-[14px]
            ${reveal ? 'pr-16' : ''} ${error ? 'border-red-700' : 'border-ink/40 focus:border-ink/40'}
            ${inputClassName}`}
          {...rest}
        />

        {/* Sweeps in on focus, sitting exactly on the hairline. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-ink
            transition-transform duration-500 ease-soft peer-focus:scale-x-100 motion-reduce:transition-none"
        />

        {reveal && (
          <button
            type="button"
            onClick={() => setShown((current) => !current)}
            className="absolute bottom-2.5 right-0 text-[12px] text-stone underline decoration-stone/40
              underline-offset-4 transition-colors duration-300 hover:text-ink"
          >
            {shown ? 'Hide' : 'Show'}
          </button>
        )}
      </div>

      {(error || hint) && (
        <p
          id={`${id}-note`}
          className={`mt-2 text-[12px] ${error ? 'text-red-700' : 'text-stone'}`}
        >
          {error || hint}
        </p>
      )}
    </div>
  )
}
