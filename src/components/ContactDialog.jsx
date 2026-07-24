import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { brand } from '../data/site.js'
import Field from './Field.jsx'

const DialogContext = createContext(() => {})

/** Any component can call useContactDialog() to open the form. */
export function useContactDialog() {
  return useContext(DialogContext)
}

export function ContactDialogProvider({ children }) {
  const [open, setOpen] = useState(false)
  const openDialog = useCallback(() => setOpen(true), [])

  return (
    <DialogContext.Provider value={openDialog}>
      {children}
      <ContactDialog open={open} onClose={() => setOpen(false)} />
    </DialogContext.Provider>
  )
}

function ContactDialog({ open, onClose }) {
  const panelRef = useRef(null)
  const previousFocus = useRef(null)
  const [values, setValues] = useState({ name: '', surname: '', phone: '', email: '', comment: '' })
  const [consent, setConsent] = useState(true)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const set = (key) => (value) => setValues((current) => ({ ...current, [key]: value }))

  useEffect(() => {
    if (!open) return undefined
    previousFocus.current = document.activeElement
    document.body.style.overflow = 'hidden'
    panelRef.current?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key !== 'Tab') return
      const focusable = panelRef.current?.querySelectorAll(
        'a[href], button:not([disabled]), input, textarea, select',
      )
      if (!focusable?.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
      previousFocus.current?.focus?.()
    }
  }, [open, onClose])

  if (!open) return null

  const submit = (event) => {
    event.preventDefault()
    const next = {}
    if (!values.name.trim()) next.name = 'Add your name so we know who we are calling.'
    if (!values.phone.trim() && !values.email.trim()) next.contact = 'Add a phone number or an email address.'
    if (!consent) next.consent = 'Tick the box so we can store your details.'
    setErrors(next)
    if (Object.keys(next).length === 0) setSent(true)
  }

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-8">
      <button
        type="button"
        aria-label="Close the form"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default bg-black/35 backdrop-blur-[1px] animate-fade"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-dialog-title"
        tabIndex={-1}
        className="relative max-h-full w-full max-w-[720px] overflow-y-auto rounded-[22px] bg-white
          p-6 shadow-[0_30px_70px_rgba(29,31,28,0.26)] outline-none animate-pop sm:p-8 lg:p-10"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close the form"
          className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full text-ink/70
            transition-colors duration-300 hover:bg-ink/5 hover:text-ink sm:right-6 sm:top-6"
        >
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-4 w-4">
            <path
              d="M4.5 4.5l11 11M15.5 4.5l-11 11"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <h2
          id="contact-dialog-title"
          className="font-display text-[28px] font-extrabold leading-[0.9] tracking-[-0.03em] sm:text-[clamp(22px,1.9vw,34px)]"
        >
          Connect
          <br />
          with us
        </h2>

        {sent ? (
          <div className="mt-8 lg:mt-9">
            <p className="text-[15px] font-medium">
              Thanks{values.name ? `, ${values.name.trim().split(' ')[0]}` : ''} — your message is in.
            </p>
            <p className="mt-2.5 max-w-[52ch] text-[13px] leading-[1.7] text-stone">
              We answer every enquiry the same working day. If it is urgent, call the showroom on{' '}
              {brand.showroomPhone}.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-7 inline-flex h-[44px] items-center rounded-full bg-ink px-7
                text-[13px] font-medium text-paper transition-colors duration-300 hover:bg-panelDeep"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="mt-7 lg:mt-9">
            <div className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
              <Field label="Name" value={values.name} onChange={set('name')} error={errors.name} autoComplete="given-name" />
              <Field label="Surname" value={values.surname} onChange={set('surname')} autoComplete="family-name" />

              <div>
                <label htmlFor="cd-phone" className="flex items-center gap-2 text-[13px] text-stone">
                  <span aria-hidden="true" className="text-base leading-none">🇺🇸</span>
                  +1
                </label>
                <input
                  id="cd-phone"
                  type="tel"
                  value={values.phone}
                  onChange={(event) => set('phone')(event.target.value)}
                  autoComplete="tel"
                  className="mt-1.5 w-full border-b border-ink/70 bg-transparent pb-2 text-[14px]
                    outline-none transition-colors duration-300 focus:border-ink"
                />
              </div>

              <Field label="E-mail" type="email" value={values.email} onChange={set('email')} autoComplete="email" />

              <Field label="Comment" value={values.comment} onChange={set('comment')} className="sm:col-span-2" />
            </div>

            {errors.contact && <p className="mt-4 text-[13px] text-red-700">{errors.contact}</p>}

            <div className="mt-8 flex flex-col items-stretch gap-5 sm:flex-row sm:flex-wrap sm:items-center lg:mt-9">
              <button
                type="submit"
                className="inline-flex h-[48px] w-full items-center justify-center rounded-full bg-ink px-7
                  text-[14px] font-medium text-paper transition-colors duration-300 hover:bg-panelDeep
                  active:scale-[0.99] sm:h-[44px] sm:max-w-[220px] sm:text-[13px]"
              >
                Contact me
              </button>

              <label className="flex items-center gap-3 text-[14px] sm:text-[13px]">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(event) => setConsent(event.target.checked)}
                  className="h-4 w-4 accent-ink"
                />
                <span className="underline decoration-ink/40 underline-offset-4">
                  I agree with the privacy policy
                </span>
              </label>
            </div>
            {errors.consent && <p className="mt-3 text-[13px] text-red-700">{errors.consent}</p>}
          </form>
        )}
      </div>
    </div>
  )
}
