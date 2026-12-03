import { useState } from 'react'
import { TextField } from '../components/TextField'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

interface LoginPageProps {
  onNavigateToSignup: () => void
}

export function LoginPage({ onNavigateToSignup }: LoginPageProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const nextErrors: { email?: string; password?: string } = {}
    if (!email) {
      nextErrors.email = 'Email is required.'
    } else if (!EMAIL_PATTERN.test(email)) {
      nextErrors.email = 'Enter a valid email address.'
    }
    if (!password) {
      nextErrors.password = 'Password is required.'
    } else if (password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters.'
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setIsSuccess(false)
      return
    }

    setIsSubmitting(true)
    console.log('Login submitted', { email, password: '***' })
    setIsSuccess(true)
    setIsSubmitting(false)
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-primary p-4 sm:p-8">
      <div className="flex min-h-[1080px] w-full max-w-[1920px] flex-col overflow-hidden border border-card-border bg-white lg:flex-row">
        {/* Left panel */}
        <section className="relative flex w-full flex-col justify-between bg-primary-overlay p-10 sm:p-16 lg:w-[648px] lg:shrink-0 lg:p-0">
          <h1 className="text-[32px] leading-[42px] tracking-[2px] text-white sm:text-[50px] sm:leading-[60px] lg:mt-[203px] lg:ml-[80px] lg:w-[473px]">
            <span className="block font-normal">Need webdesign </span>
            <span className="block font-normal">for your business? </span>
            <span className="block">
              <span className="font-extrabold text-primary">Design Spacee</span>
              <span className="font-normal"> will help you. </span>
            </span>
          </h1>

          <div className="relative my-12 lg:my-0 lg:ml-[165px] lg:mb-[186px]">
            <div
              aria-hidden="true"
              className="size-[180px] rounded-tr-[70px] rounded-br-[70px] bg-primary shadow-[0_4px_24px_rgba(0,0,0,0.15)] sm:size-[303px] sm:rounded-tr-[120px] sm:rounded-br-[120px]"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-center text-[180px] font-extrabold leading-[40px] tracking-[24px] text-logo-letter sm:text-[300px]"
            >
              S
            </span>
          </div>

          <p className="text-[16px] leading-[40px] tracking-[1.28px] text-white lg:absolute lg:bottom-[26px] lg:left-[201px]">
            figma.com/@designspacee
          </p>
        </section>

        {/* Right panel */}
        <section className="flex flex-1 items-center justify-center rounded-t-[50px] bg-white px-4 py-16 lg:rounded-l-[50px] lg:rounded-tr-none">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="w-full max-w-[575px]"
          >
            <h2 className="text-[30px] font-extrabold leading-[40px] tracking-[2.4px] text-black">
              Sign-in
            </h2>

            <div className="mt-[80px] flex flex-col gap-[36px]">
              <TextField
                id="email"
                label="Email"
                type="email"
                value={email}
                onChange={setEmail}
                autoComplete="email"
                error={errors.email}
              />
              <TextField
                id="password"
                label="Password"
                type="password"
                value={password}
                onChange={setPassword}
                autoComplete="current-password"
                error={errors.password}
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-[44px] h-[60px] w-full rounded-[8px] bg-primary text-[16px] font-extrabold leading-[40px] tracking-[1.28px] text-white hover:bg-[#4a75d4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-60"
            >
              Login
            </button>

            {isSuccess ? (
              <p className="mt-3 text-sm text-primary" role="status">
                Logged in successfully.
              </p>
            ) : null}

            <p className="mt-[19px] text-center text-[16px] leading-[40px] tracking-[1.28px] text-black">
              Don’t have an account?{' '}
              <a
                href="/signup"
                onClick={(event) => {
                  event.preventDefault()
                  onNavigateToSignup()
                }}
                className="font-extrabold text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Signup Here
              </a>
            </p>
          </form>
        </section>
      </div>
    </main>
  )
}
