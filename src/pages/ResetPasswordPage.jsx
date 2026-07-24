import { useState } from 'react'
import AuthLayout from '../components/AuthLayout.jsx'
import AuthSuccess from '../components/AuthSuccess.jsx'
import Field from '../components/Field.jsx'
import Pill from '../components/Pill.jsx'
import usePendingSubmit from '../hooks/usePendingSubmit.js'
import image from '../assets/images/dodge-charger.jpg'

export default function ResetPasswordPage() {
  const [email, setEmail] = useState('')

  const { errors, submit, pending, done } = usePendingSubmit({
    validate: () => {
      const found = {}
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) found.email = 'Enter the email address on your account.'
      return found
    },
  })

  return (
    <AuthLayout
      title={
        <>
          Reset your
          <br />
          password
        </>
      }
      intro="Give us the address on the account and we will send a link to set a new password."
      image={image}
      imageAlt="1969 Dodge Charger photographed at speed"
      caption="1969 Dodge Charger R/T — in the workshop this month"
      aside={
        <p className="text-[14px] text-stone sm:text-[13px]">
          Prefer to talk to someone? The showroom answers on{' '}
          <a href="tel:+17015811331" className="text-ink underline decoration-ink/40 underline-offset-4 hover:decoration-ink">
            +1 (701) 581-1331
          </a>
          .
        </p>
      }
    >
      {done ? (
        <AuthSuccess
          title="Check your inbox"
          body={`If ${email.trim()} matches an account, a reset link is on its way. No email is actually sent yet — this is the front end only.`}
          action={
            <Pill href="#/sign-in" tone="solid" size="cta" arrow block className="sm:w-auto">
              Back to sign in
            </Pill>
          }
        />
      ) : (
        <form onSubmit={submit} noValidate>
          <Field
            label="Email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={setEmail}
            error={errors.email}
          />

          <div className="mt-9">
            <Pill type="submit" tone="solid" size="cta" block pending={pending} disabled={pending}>
              {pending ? 'Sending link' : 'Send reset link'}
            </Pill>
          </div>

          <p className="mt-6 text-[14px] text-stone sm:text-[13px]">
            Remembered it?{' '}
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
