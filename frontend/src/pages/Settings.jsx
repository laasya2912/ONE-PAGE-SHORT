import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import {
  Settings as SettingsIcon,
  User,
  Mail,
  Bell,
  ShieldCheck,
  LockKeyhole,
  CalendarDays,
  AlertCircle,
  CheckCircle2,
  Save,
  RotateCcw,
  ArrowLeft,
  Clock,
} from 'lucide-react'

const defaultPreferences = {
  deadlineAlerts: true,
  correctionAlerts: true,
  verificationAlerts: true,
  emailNotifications: false,
}

const notificationOptions = [
  {
    key: 'deadlineAlerts',
    title: 'Application Deadline Alerts',
    description: 'Receive reminders about upcoming application deadlines.',
    icon: CalendarDays,
  },
  {
    key: 'correctionAlerts',
    title: 'Correction Window Alerts',
    description: 'Receive updates about application correction opportunities.',
    icon: Clock,
  },
  {
    key: 'verificationAlerts',
    title: 'Verification Updates',
    description: 'Receive updates about application verification results.',
    icon: ShieldCheck,
  },
  {
    key: 'emailNotifications',
    title: 'Email Notifications',
    description: 'Receive important application updates through email.',
    icon: Mail,
  },
]

function Settings({ user }) {
  const navigate = useNavigate()

  const [preferences, setPreferences] = useState(() => {
    try {
      const saved = localStorage.getItem(
        `ops-preferences-${user?.email || 'guest'}`
      )

      return saved
        ? { ...defaultPreferences, ...JSON.parse(saved) }
        : { ...defaultPreferences }
    } catch {
      return { ...defaultPreferences }
    }
  })

  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const togglePreference = (key) => {
    setPreferences((previous) => ({
      ...previous,
      [key]: !previous[key],
    }))

    setMessage('')
    setError('')
  }

  const savePreferences = () => {
    try {
      localStorage.setItem(
        `ops-preferences-${user?.email || 'guest'}`,
        JSON.stringify(preferences)
      )

      setMessage('Preferences saved successfully on this device.')
      setError('')
    } catch {
      setError('Unable to save preferences. Please try again.')
      setMessage('')
    }
  }

  const resetPreferences = () => {
    const confirmed = window.confirm(
      'Reset all notification preferences to their default values?'
    )

    if (!confirmed) return

    setPreferences({ ...defaultPreferences })
    setMessage('')
    setError('')
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8">

      {/* Page Header */}
      <section>

        <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-4 py-2 text-xs font-bold text-teal-700">
          <SettingsIcon size={16} />
          ACCOUNT PREFERENCES
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
          Settings
        </h1>

        <p className="mt-3 text-sm leading-6 text-slate-500">
          Manage your profile, notification preferences
          and account settings.
        </p>

      </section>

      {/* Profile Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-950 via-blue-900 to-teal-800 p-8 text-white shadow-lg">

        <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/10" />

        <div className="relative flex flex-wrap items-center gap-6">

          <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-3xl font-bold text-teal-200">

            {(user?.name || 'Applicant')
              .charAt(0)
              .toUpperCase()}

          </div>

          <div>

            <h2 className="text-2xl font-bold">
              {user?.name || 'Applicant'}
            </h2>

            <p className="mt-2 text-sm text-blue-200">
              {user?.email || 'Email not available'}
            </p>

            <span className="mt-3 inline-flex rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-teal-200">
              Applicant Account
            </span>

          </div>

        </div>

      </section>

      {/* Profile Information */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:p-8">

        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
            <User size={23} />
          </div>

          <div>

            <h2 className="text-lg font-bold text-slate-900">
              Profile Information
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Your current account details
            </p>

          </div>

        </div>

        <div className="mt-7 grid gap-6 md:grid-cols-2">

          <div>

            <label className="text-sm font-semibold text-slate-700">
              Full Name
            </label>

            <div className="mt-2 flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">

              <User size={18} className="text-slate-400" />

              <input
                type="text"
                value={user?.name || ''}
                readOnly
                className="w-full bg-transparent text-sm text-slate-700 outline-none"
              />

            </div>

          </div>

          <div>

            <label className="text-sm font-semibold text-slate-700">
              Email Address
            </label>

            <div className="mt-2 flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">

              <Mail size={18} className="text-slate-400" />

              <input
                type="email"
                value={user?.email || ''}
                readOnly
                className="w-full bg-transparent text-sm text-slate-700 outline-none"
              />

            </div>

          </div>

        </div>

        <p className="mt-5 text-xs text-slate-500">
          Profile editing is currently unavailable.
        </p>

      </section>

      {/* Notification Preferences */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:p-8">

        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
            <Bell size={23} />
          </div>

          <div>

            <h2 className="text-lg font-bold text-slate-900">
              Notification Preferences
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Choose the application updates you want to receive.
            </p>

          </div>

        </div>

        <div className="mt-7 divide-y divide-slate-100">

          {notificationOptions.map((option) => {

            const Icon = option.icon

            return (
              <div
                key={option.key}
                className="flex items-center justify-between gap-4 py-5"
              >

                <div className="flex items-start gap-4">

                  <div className="shrink-0 rounded-xl bg-slate-50 p-3 text-slate-600">
                    <Icon size={21} />
                  </div>

                  <div>

                    <h3 className="text-sm font-semibold text-slate-800">
                      {option.title}
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      {option.description}
                    </p>

                  </div>

                </div>

                <button
                  type="button"
                  role="switch"
                  aria-label={option.title}
                  aria-checked={preferences[option.key]}
                  onClick={() => togglePreference(option.key)}
                  className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
                    preferences[option.key]
                      ? 'bg-teal-600'
                      : 'bg-slate-300'
                  }`}
                >

                  <span
                    className={`absolute left-1 top-1 h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
                      preferences[option.key]
                        ? 'translate-x-5'
                        : 'translate-x-0'
                    }`}
                  />

                </button>

              </div>
            )
          })}

        </div>

        <div className="mt-5 flex items-start gap-3 rounded-xl bg-blue-50 p-4">

          <AlertCircle
            size={19}
            className="shrink-0 text-blue-700"
          />

          <p className="text-xs leading-6 text-blue-800">
            Preferences are saved on this device.
            Automated notification delivery is not currently active.
          </p>

        </div>

        {/* Success Message */}
        {message && (

          <div
            role="status"
            className="mt-5 flex items-center gap-3 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700"
          >

            <CheckCircle2 size={20} />
            {message}

          </div>

        )}

        {/* Error Message */}
        {error && (

          <div
            role="alert"
            className="mt-5 flex items-center gap-3 rounded-xl bg-red-50 p-4 text-sm text-red-700"
          >

            <AlertCircle size={20} />
            {error}

          </div>

        )}

        <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-6">

          <button
            onClick={resetPreferences}
            className="flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
          >

            <RotateCcw size={17} />
            Reset to Default

          </button>

          <button
            onClick={savePreferences}
            className="flex items-center gap-2 rounded-xl bg-teal-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-700"
          >

            <Save size={18} />
            Save Preferences

          </button>

        </div>

      </section>

      {/* Account Security */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:p-8">

        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-violet-50 p-3 text-violet-700">
            <ShieldCheck size={23} />
          </div>

          <div>

            <h2 className="text-lg font-bold text-slate-900">
              Account Security
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Manage your account security settings.
            </p>

          </div>

        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 p-5">

          <div className="flex items-center gap-3">

            <div className="rounded-xl bg-slate-100 p-3 text-slate-600">
              <LockKeyhole size={22} />
            </div>

            <div>

              <h3 className="text-sm font-bold text-slate-800">
                Change Password
              </h3>

              <p className="mt-1 text-xs text-slate-500">
                Password management is currently unavailable.
              </p>

            </div>

          </div>

          <button
            disabled
            className="cursor-not-allowed rounded-xl bg-slate-100 px-5 py-3 text-xs font-semibold text-slate-400"
          >
            Change Password
          </button>

        </div>

      </section>

      {/* Navigation */}
      <section className="flex items-center justify-between">

        <button
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-100"
        >

          <ArrowLeft size={18} />
          Back to Dashboard

        </button>

      </section>

    </div>
  )
}

export default Settings