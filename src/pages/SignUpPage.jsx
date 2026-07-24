import { useState } from 'react'
import AuthLayout from '../components/AuthLayout.jsx'
import AuthSuccess from '../components/AuthSuccess.jsx'
import Field from '../components/Field.jsx'
import Pill from '../components/Pill.jsx'
import PasswordStrength, { scorePassword } from '../components/PasswordStrength.jsx'
import usePendingSubmit from '../hooks/usePendingSubmit.js'
import image from '../assets/images/toyota-2000gt.jpg'

export default function SignUpPage() {
  const [values, setValues] = useState({ name: '', surname: '', email: '', password: '' })
  const [terms, setTerms] = useState(false)
  const set = (key) => (value) => setValues((current) => ({ ...current, [key]: value }))

  const { errors, submit, pending, done } = usePendingSubmit({
    validate: () => {
      const found = {}
      if (!values.name.trim()) found.name = 'We need a name for the account.'
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) found.email = 'Enter a valid email address.'
      if (scorePassword(values.password) < 2) found.password = 'Choose something harder to guess — 8 characters or more.'
      if (!terms) found.terms = 'Please accept the terms to continue.'
      return found
    },
  })

  return (
    <AuthLayout
      title={
        <>
          Create
          <br />
          an account
        </>
      }
      intro="Save cars you are watching, get first sight of new arrivals, and keep your paperwork in one place."
      image={image}
      imageAlt="1967 Toyota 2000GT photographed from the rear three-quarter"
      caption="1967 Toyota 2000GT — 351 built, this one chassis 123"
    >
      {done ? (
        <AuthSuccess
          title="Account created"
          body="Front-end only for now — no account has been stored. Wire this form to your API and the screens work as they are."
          action={
            <Pill href="#/sign-in" tone="solid" size="cta" arrow block className="sm:w-auto">
              Go to sign in
            </Pill>
          }
        />
      ) : (
        <form onSubmit={submit} noValidate>
          <div className="grid gap-7 sm:grid-cols-2">
            <Field label="Name" autoComplete="given-name" value={values.name} onChange={set('name')} error={errors.name} />
            <Field label="Surname" autoComplete="family-name" value={values.surname} onChange={set('surname')} />
          </div>

          <div className="mt-7 space-y-7">
            <Field
              label="Email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={set('email')}
              error={errors.email}
            />
            <div>
              <Field
                label="Password"
                type="password"
                autoComplete="new-password"
                reveal
                value={values.password}
                onChange={set('password')}
                error={errors.password}
              />
              <PasswordStrength value={values.password} />
            </div>
          </div>

          <label className="mt-7 flex items-start gap-3 text-[14px] sm:text-[13px]">
            <input
              type="checkbox"
              checked={terms}
              onChange={(event) => setTerms(event.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 accent-ink"
            />
            <span>
              I agree to the{' '}
              <a href="#/" className="underline decoration-ink/40 underline-offset-4 hover:decoration-ink">
                terms and privacy policy
              </a>
              .
            </span>
          </label>
          {errors.terms && <p className="mt-2 text-[12px] text-red-700">{errors.terms}</p>}

          <div className="mt-9">
            <Pill type="submit" tone="solid" size="cta" block pending={pending} disabled={pending}>
              {pending ? 'Creating account' : 'Create account'}
            </Pill>
          </div>

          <p className="mt-6 text-[14px] text-stone sm:text-[13px]">
            Already registered?{' '}
            <a
              href="#/sign-in"
              className="relative text-ink after:absolute after:bottom-0 after:left-0 after:h-px after:w-full
                after:origin-right after:scale-x-0 after:bg-ink after:transition-transform after:duration-300
                after:ease-soft hover:after:origin-left hover:after:scale-x-100"
            >
              Sign in
            </a>
          </p>
        </form>
      )}
    </AuthLayout>
  )
}
