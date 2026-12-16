import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import {
  ScanLine,
  UserRound,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react'

function Register({ onLogin }) {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setFormData((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }))

    setError('')
  }

  const handleRegister = (e) => {
    e.preventDefault()
    setError('')

    const { name, email, password, confirmPassword } = formData

    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      setError('Please complete all fields.')
      return
    }

    if (name.trim().length < 2) {
      setError('Please enter a valid full name.')
      return
    }

    if (password.length < 8) {
      setError('Password must contain at least 8 characters.')
      return
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    if (onLogin) {
      onLogin({
        name: name.trim(),
        email: email.trim().toLowerCase(),
      })
    }

    navigate('/dashboard')
  }

  const passwordChecks = [
    {
      label: 'At least 8 characters',
      valid: formData.password.length >= 8,
    },
    {
      label: 'Contains an uppercase letter',
      valid: /[A-Z]/.test(formData.password),
    },
    {
      label: 'Contains a number',
      valid: /[0-9]/.test(formData.password),
    },
    {
      label: 'Passwords match',
      valid:
        formData.password.length > 0 &&
        formData.password === formData.confirmPassword,
    },
  ]

  const inputStyle =
    'w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-12 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100'

  return (
    <div className="grid min-h-screen bg-white lg:grid-cols-2">

      {/* LEFT SECTION */}

      <div className="relative hidden overflow-hidden bg-[#0b1730] p-12 text-white lg:flex lg:flex-col">

        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-teal-500/10 blur-3xl" />

        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

        {/* BRAND */}

        <Link to="/" className="relative flex items-center gap-3">

          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-400 text-[#0b1730]">
            <ScanLine size={28} />
          </div>

          <div>
            <h1 className="text-xl font-extrabold">
              ONE PAGE
              <span className="text-teal-400"> SHORT</span>
            </h1>

            <p className="mt-1 text-[10px] tracking-widest text-slate-400">
              AI APPLICATION VERIFICATION
            </p>
          </div>

        </Link>

        {/* MAIN CONTENT */}

        <div className="relative my-auto max-w-xl py-16">

          <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-3xl border border-teal-400/20 bg-teal-400/10 text-teal-400">
            <ShieldCheck size={42} strokeWidth={1.5} />
          </div>

          <h2 className="text-5xl font-extrabold leading-tight">
            Every opportunity
            <span className="mt-2 block text-teal-400">
              deserves a chance.
            </span>
          </h2>

          <p className="mt-7 text-lg leading-8 text-slate-400">
            Create your applicant workspace and discover
            a smarter way to review your documents before
            submitting important applications.
          </p>

          <div className="mt-10 space-y-5">

            {[
              'Understand official application requirements',
              'Identify potential documentation mistakes',
              'Receive actionable correction recommendations',
              'Generate a comprehensive verification report',
            ].map((item) => (

              <div
                key={item}
                className="flex items-center gap-4"
              >

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-400/10 text-teal-400">
                  <CheckCircle2 size={21} />
                </div>

                <p className="text-sm font-medium text-slate-300">
                  {item}
                </p>

              </div>

            ))}

          </div>

          <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-6">

            <p className="text-sm font-semibold text-teal-300">
              Our Mission
            </p>

            <p className="mt-3 text-sm leading-7 text-slate-400">
              No applicant should lose a valuable opportunity
              because of an avoidable documentation mistake.
            </p>

          </div>

        </div>

        <p className="relative text-xs text-slate-500">
          © 2026 ONE PAGE SHORT. All rights reserved.
        </p>

      </div>

      {/* RIGHT SECTION */}

      <div className="flex min-h-screen flex-col px-6 py-8 sm:px-12">

        <Link
          to="/"
          className="flex w-fit items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-teal-600"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        <div className="mx-auto my-auto w-full max-w-md py-10">

          {/* MOBILE BRAND */}

          <div className="mb-8 flex items-center gap-3 lg:hidden">

            <div className="rounded-xl bg-[#0b1730] p-3 text-teal-400">
              <ScanLine size={25} />
            </div>

            <h1 className="text-xl font-extrabold">
              ONE PAGE
              <span className="text-teal-600"> SHORT</span>
            </h1>

          </div>

          {/* HEADING */}

          <div className="mb-8">

            <p className="text-xs font-bold tracking-widest text-teal-600">
              GET STARTED
            </p>

            <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900">
              Create an account
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              Start your application verification journey.
            </p>

          </div>

          {/* ERROR MESSAGE */}

          {error && (
            <div
              role="alert"
              className="mb-5 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600"
            >
              <AlertCircle size={19} className="shrink-0" />
              {error}
            </div>
          )}

          {/* REGISTRATION FORM */}

          <form onSubmit={handleRegister} className="space-y-5">

            {/* FULL NAME */}

            <div>

              <label
                htmlFor="name"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Full Name
              </label>

              <div className="relative">

                <UserRound
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className={inputStyle}
                />

              </div>

            </div>

            {/* EMAIL */}

            <div>

              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Email Address
              </label>

              <div className="relative">

                <Mail
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={inputStyle}
                />

              </div>

            </div>

            {/* PASSWORD */}

            <div>

              <label
                htmlFor="password"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Password
              </label>

              <div className="relative">

                <LockKeyhole
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className={inputStyle}
                />

                <button
                  type="button"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>

              </div>

            </div>

            {/* CONFIRM PASSWORD */}

            <div>

              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Confirm Password
              </label>

              <div className="relative">

                <LockKeyhole
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  className={inputStyle}
                />

                <button
                  type="button"
                  aria-label={
                    showConfirmPassword
                      ? 'Hide confirmation password'
                      : 'Show confirmation password'
                  }
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>

              </div>

            </div>

            {/* PASSWORD CHECKLIST */}

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">

              <p className="mb-3 text-xs font-bold text-slate-700">
                Password Checklist
              </p>

              <div className="grid gap-3 sm:grid-cols-2">

                {passwordChecks.map((check) => (

                  <div
                    key={check.label}
                    className={`flex items-center gap-2 text-xs ${
                      check.valid
                        ? 'text-emerald-600'
                        : 'text-slate-400'
                    }`}
                  >

                    <CheckCircle2 size={15} className="shrink-0" />

                    {check.label}

                  </div>

                ))}

              </div>

              <p className="mt-3 text-[11px] text-slate-500">
                Uppercase letters and numbers are recommended.
              </p>

            </div>

            {/* REGISTER BUTTON */}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#0b1730] py-4 font-semibold text-white transition hover:bg-teal-700"
            >
              Create Demo Account
              <ArrowRight size={19} />
            </button>

          </form>

          {/* LOGIN LINK */}

          <p className="mt-7 text-center text-sm text-slate-500">

            Already have an account?{' '}

            <Link
              to="/login"
              className="font-bold text-teal-600 hover:text-teal-700"
            >
              Sign In
            </Link>

          </p>

          {/* PROTOTYPE NOTICE */}

          <div className="mt-7 rounded-xl border border-teal-100 bg-teal-50 p-4">

            <div className="flex items-center gap-2 text-xs font-bold text-teal-800">
              <ShieldCheck size={18} />
              Frontend Preview
            </div>

            <p className="mt-2 text-xs leading-6 text-teal-700">
              Registration currently creates a temporary demo
              session. No account or password is stored.
              Please use fictional information and a demo password.
            </p>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Register