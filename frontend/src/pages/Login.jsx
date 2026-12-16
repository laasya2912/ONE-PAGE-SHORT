import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import {
  ScanLine,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  FileCheck,
  ScanSearch,
  AlertCircle,
} from 'lucide-react'

function Login({ onLogin }) {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()
    setError('')

    if (!email.trim() || !password) {
      setError('Please enter your email and password.')
      return
    }

    if (
      email.trim().toLowerCase() !== 'demo@onepageshort.com' ||
      password !== 'Demo@123'
    ) {
      setError('Invalid demo email or password.')
      return
    }

    if (onLogin) {
      onLogin({
        name: 'Demo Applicant',
        email: email.trim().toLowerCase(),
      })
    }

    navigate('/dashboard')
  }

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

        {/* LEFT CONTENT */}

        <div className="relative my-auto max-w-xl py-16">

          <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-3xl border border-teal-400/20 bg-teal-400/10 text-teal-400">
            <ShieldCheck size={42} strokeWidth={1.5} />
          </div>

          <h2 className="text-5xl font-extrabold leading-tight">
            Your preparation.
            <span className="mt-2 block text-teal-400">
              Your opportunity.
            </span>
          </h2>

          <p className="mt-7 text-lg leading-8 text-slate-400">
            Review your applications, identify potential
            documentation errors and take the next step
            with greater confidence.
          </p>

          <div className="mt-10 space-y-5">

            {[
              {
                icon: ScanSearch,
                title: 'Intelligent Requirement Analysis',
                description: 'Understand official notification requirements.',
              },
              {
                icon: FileCheck,
                title: 'Smart Document Verification',
                description: 'Identify potential application deficiencies.',
              },
              {
                icon: ShieldCheck,
                title: 'Actionable Recommendations',
                description: 'Understand what needs to be corrected.',
              },
            ].map((item) => {

              const Icon = item.icon

              return (
                <div
                  key={item.title}
                  className="flex items-center gap-4"
                >

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/5 text-teal-400">
                    <Icon size={23} />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-xs text-slate-400">
                      {item.description}
                    </p>
                  </div>

                </div>
              )
            })}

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

            <h1 className="text-xl font-extrabold text-slate-900">
              ONE PAGE
              <span className="text-teal-600"> SHORT</span>
            </h1>

          </div>

          {/* HEADING */}

          <div className="mb-9">

            <p className="text-xs font-bold tracking-widest text-teal-600">
              APPLICANT WORKSPACE
            </p>

            <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900">
              Welcome back
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              Sign in to continue reviewing your applications.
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

          {/* LOGIN FORM */}

          <form onSubmit={handleLogin} className="space-y-6">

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
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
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
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-12 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                />

                <button
                  type="button"
                  aria-label={
                    showPassword ? 'Hide password' : 'Show password'
                  }
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                >

                  {showPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}

                </button>

              </div>

            </div>

            {/* LOGIN BUTTON */}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#0b1730] py-4 font-semibold text-white transition hover:bg-teal-700"
            >
              Sign In
              <ArrowRight size={19} />
            </button>

          </form>

          {/* REGISTER LINK */}

          <p className="mt-7 text-center text-sm text-slate-500">

            Don't have an account?{' '}

            <Link
              to="/register"
              className="font-bold text-teal-600 hover:text-teal-700"
            >
              Create an account
            </Link>

          </p>

          {/* DEMO CREDENTIALS */}

          <div className="mt-9 rounded-2xl border border-teal-100 bg-teal-50 p-5">

            <div className="flex items-center gap-2 text-sm font-bold text-teal-800">
              <ShieldCheck size={19} />
              Demo Access
            </div>

            <p className="mt-2 text-xs leading-5 text-teal-700">
              Use these credentials to explore the frontend
              prototype without a backend connection.
            </p>

            <div className="mt-4 space-y-2 text-xs text-slate-600">

              <p>
                <strong>Email:</strong> demo@onepageshort.com
              </p>

              <p>
                <strong>Password:</strong> Demo@123
              </p>

            </div>

            <button
              type="button"
              onClick={() => {
                setEmail('demo@onepageshort.com')
                setPassword('Demo@123')
                setError('')
              }}
              className="mt-4 w-full rounded-lg border border-teal-200 bg-white py-2.5 text-xs font-bold text-teal-700 transition hover:bg-teal-100"
            >
              Use Demo Credentials
            </button>

          </div>

          <p className="mt-6 text-center text-xs leading-5 text-slate-400">
            Frontend demonstration only. Real authentication
            will be enabled after backend integration.
          </p>

        </div>

      </div>

    </div>
  )
}

export default Login