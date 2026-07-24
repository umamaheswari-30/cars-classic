import { useState } from 'react'
import AuthLayout from '../components/AuthLayout.jsx'
import AuthSuccess from '../components/AuthSuccess.jsx'
import Field from '../components/Field.jsx'
import Pill from '../components/Pill.jsx'
import usePendingSubmit from '../hooks/usePendingSubmit.js'
import image from '../assets/images/corvette-1962.jpg'

export default function SignInPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(true)

  const { errors, submit, pending, done } = usePendingSubmit({
    validate: () => {
      const found = {}
      if (!email.trim()) found.email = 'Enter the email address on your account.'
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) found.email = 'That does not look like an email address.'
      if (!password) found.password = 'Enter your password.'
      return found
    },
  })

  return (
    <AuthLayout
      title="Sign in"
      intro="Saved cars, your enquiry history and any deposit you have placed, in one account."
      image={image}
      imageAlt="1962 Chevrolet Corvette photographed at the showroom"
      caption="1962 Chevrolet Corvette — sold to a client in Anchorage, March 2024"
    >
      {done ? (
        <AuthSuccess
          title="You're signed in"
          body="Nothing is stored yet — these forms are front-end only until an authentication API is connected."
          action={
            <Pill href="#/cars" tone="solid" size="cta" arrow block className="sm:w-auto">
              Browse the floor
            </Pill>
          }
        />
      ) : (
        <form onSubmit={submit} noValidate>
          <div className="space-y-7">
            <Field
              label="Email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={setEmail}
              error={errors.email}
            />
            <Field
              label="Password"
              type="password"
              autoComplete="current-password"
              reveal
              value={password}
              onChange={setPassword}
              error={errors.password}
            />
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
            <label className="flex items-center gap-3 text-[14px] sm:text-[13px]">
              <input
                type="checkbox"
                checked={remember}
                onChange={(event) => setRemember(event.target.checked)}
                className="h-4 w-4 accent-ink"
              />
              Keep me signed in
            </label>

            <a
              href="#/reset-password"
              className="relative py-0.5 text-[14px] text-stone transition-colors duration-300 hover:text-ink
                after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-right
                after:scale-x-0 after:bg-ink after:transition-transform after:duration-300 after:ease-soft
                hover:after:origin-left hover:after:scale-x-100 sm:text-[13px]"
            >
              Forgotten your password?
            </a>
          </div>

          <div className="mt-9">
            <Pill type="submit" tone="solid" size="cta" block pending={pending} disabled={pending}>
              {pending ? 'Signing in' : 'Sign in'}
            </Pill>
          </div>

          <p className="mt-6 text-[14px] text-stone sm:text-[13px]">
            No account yet?{' '}
            <a
              href="#/sign-up"
              className="relative text-ink after:absolute after:bottom-0 after:left-0 after:h-px after:w-full
                after:origin-right after:scale-x-0 after:bg-ink after:transition-transform after:duration-300
                after:ease-soft hover:after:origin-left hover:after:scale-x-100"
            >
              Create one
            </a>
          </p>
        </form>
      )}
    </AuthLayout>
  )
}
