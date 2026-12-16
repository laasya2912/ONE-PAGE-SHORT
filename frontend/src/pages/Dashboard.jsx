import { useNavigate } from 'react-router-dom'

import {
  FileText,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Clock,
  Files,
  ScanSearch,
  Download,
  Sparkles,
  Plus,
} from 'lucide-react'

import StatCard from '../components/StatCard'

function Dashboard({
  user,
  notificationFile = null,
  documents = {},
  onNewApplication,
}) {
  const navigate = useNavigate()

  const applicantName = user?.name || 'Applicant'

  const uploadedCount = Object.values(documents).filter(Boolean).length

  const hasNotification = Boolean(notificationFile)

  const hasDocuments = uploadedCount > 0

  const hasApplication = hasNotification || hasDocuments

  const readyForReview = hasNotification && hasDocuments

  const completedSteps =
    Number(hasNotification) + Number(hasDocuments)

  const progress = (completedSteps / 4) * 100

  const continueApplication = () => {
    if (!hasNotification) {
      navigate('/notification')
    } else if (!hasDocuments) {
      navigate('/documents')
    } else {
      navigate('/verification')
    }
  }

  const startNewApplication = () => {
    if (hasApplication) {
      const confirmed = window.confirm(
        'Starting a new application will clear your current uploaded files. Continue?'
      )

      if (!confirmed) return
    }

    onNewApplication?.()

    navigate('/notification')
  }

  const steps = [
    {
      title: 'Upload Notification',
      description: 'Upload the official recruitment notification.',
      icon: FileText,
      color: 'bg-blue-50 text-blue-700',
      completed: hasNotification,
      status: hasNotification ? 'Uploaded' : 'Pending',
      path: '/notification',
    },
    {
      title: 'Submit Documents',
      description: 'Add your certificates and supporting documents.',
      icon: Files,
      color: 'bg-violet-50 text-violet-700',
      completed: hasDocuments,
      status: hasDocuments ? 'Files Added' : 'Pending',
      path: '/documents',
    },
    {
      title: 'AI Verification',
      description: 'Identify missing documents and potential errors.',
      icon: ScanSearch,
      color: 'bg-amber-50 text-amber-700',
      completed: false,
      status: 'Pending AI',
      path: '/verification',
    },
    {
      title: 'Get Your Report',
      description: 'Review findings and recommended corrections.',
      icon: Download,
      color: 'bg-emerald-50 text-emerald-700',
      completed: false,
      status: 'Pending AI',
      path: '/reports',
    },
  ]

  return (
    <div className="space-y-8">

      {/* WELCOME SECTION */}

      <section className="flex flex-wrap items-center justify-between gap-4">

        <div>

          <p className="mb-2 text-xs font-bold uppercase tracking-widest text-teal-600">
            Applicant Workspace
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Welcome back, {applicantName}
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Review your documents and prepare your application
            with confidence.
          </p>

        </div>

        <button
          onClick={startNewApplication}
          className="flex items-center gap-2 rounded-xl bg-blue-950 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-900"
        >
          <Plus size={18} />
          New Application
        </button>

      </section>

      {/* STATISTICS */}

      <section>

        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">

          <h2 className="text-lg font-bold text-slate-900">
            Application Overview
          </h2>

          <span className="rounded-lg bg-teal-50 px-3 py-1 text-xs font-medium text-teal-700">
            Current Session
          </span>

        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

          <StatCard
            title="Current Application"
            value={hasApplication ? '01' : '00'}
            description="Application with selected files"
            icon={FileText}
            color="bg-blue-50 text-blue-700"
          />

          <StatCard
            title="Documents Uploaded"
            value={String(uploadedCount).padStart(2, '0')}
            description="Supporting documents selected"
            icon={Files}
            color="bg-violet-50 text-violet-700"
          />

          <StatCard
            title="Notification"
            value={hasNotification ? '01' : '00'}
            description={
              hasNotification
                ? 'Official notification selected'
                : 'Official notification not selected'
            }
            icon={CheckCircle2}
            color="bg-teal-50 text-teal-700"
          />

          <StatCard
            title="AI Verification"
            value="Pending"
            description="Awaiting AI verification"
            icon={Clock}
            color="bg-amber-50 text-amber-700"
          />

        </div>

      </section>

      {/* MAIN VERIFICATION BANNER */}

      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-950 via-blue-900 to-teal-800 p-8 text-white shadow-lg lg:p-10">

        <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full border border-white/10" />

        <div className="absolute -right-10 -top-12 h-64 w-64 rounded-full border border-white/10" />

        <div className="absolute -bottom-32 right-32 h-64 w-64 rounded-full bg-teal-400/10 blur-3xl" />

        <div className="relative flex items-center justify-between gap-8">

          <div className="max-w-2xl">

            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-teal-200">
              <Sparkles size={15} />
              AI-Powered Application Verification
            </div>

            <h2 className="mt-6 text-3xl font-bold leading-tight lg:text-4xl">
              Don't let one missing page cost you an opportunity.
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-blue-100">
              ONE PAGE SHORT is designed to identify missing documents,
              eligibility issues, incorrect information and potential
              application deficiencies before submission.
            </p>

            <button
              onClick={continueApplication}
              className="mt-7 flex items-center gap-3 rounded-xl bg-teal-400 px-6 py-3.5 text-sm font-bold text-blue-950 transition hover:bg-teal-300"
            >
              {hasApplication
                ? 'Continue Application'
                : 'Start Verification'}

              <ArrowRight size={18} />
            </button>

          </div>

          <div className="hidden shrink-0 items-center justify-center rounded-3xl border border-white/20 bg-white/10 p-10 lg:flex">

            <ShieldCheck
              size={110}
              strokeWidth={1.2}
              className="text-teal-200"
            />

          </div>

        </div>

      </section>

      {/* APPLICATION PROGRESS */}

      <section className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">

        <div className="flex flex-wrap items-center justify-between gap-4">

          <div>

            <h2 className="text-lg font-bold text-slate-900">
              Application Progress
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Track your current application workflow.
            </p>

          </div>

          <span className="rounded-xl bg-teal-50 px-4 py-2 text-sm font-bold text-teal-700">
            {completedSteps} of 4 stages
          </span>

        </div>

        <div className="mt-6 flex items-center justify-between">

          <span className="text-sm font-medium text-slate-600">
            Workflow Progress
          </span>

          <span className="text-sm font-bold text-teal-600">
            {progress}%
          </span>

        </div>

        <div
          role="progressbar"
          aria-label="Application workflow progress"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          className="mt-3 h-3 overflow-hidden rounded-full bg-slate-100"
        >

          <div
            className="h-full rounded-full bg-gradient-to-r from-teal-600 to-teal-400 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />

        </div>

        <p className="mt-3 text-xs text-slate-400">
          Progress represents workflow stages only, not eligibility
          or probability of application acceptance.
        </p>

        <div className="mt-7 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

          {steps.map((step, index) => {

            const Icon = step.icon

            return (
              <button
                key={step.title}
                onClick={() => navigate(step.path)}
                className={`relative rounded-2xl border p-5 text-left transition hover:border-teal-300 ${
                  step.completed
                    ? 'border-teal-200 bg-teal-50/40'
                    : 'border-slate-100 bg-slate-50'
                }`}
              >

                <span className="absolute right-4 top-4 text-2xl font-bold text-slate-300">
                  0{index + 1}
                </span>

                <div className={`inline-flex rounded-xl p-3 ${step.color}`}>
                  <Icon size={25} />
                </div>

                <h3 className="mt-4 text-sm font-bold text-slate-900">
                  {step.title}
                </h3>

                <p className="mt-2 text-xs leading-6 text-slate-500">
                  {step.description}
                </p>

                <div
                  className={`mt-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold ${
                    step.completed
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-slate-200 text-slate-600'
                  }`}
                >

                  {step.completed ? (
                    <CheckCircle2 size={13} />
                  ) : (
                    <Clock size={13} />
                  )}

                  {step.status}

                </div>

              </button>
            )

          })}

        </div>

      </section>


      {/* CURRENT APPLICATION */}

      <section className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">

        <div className="flex items-center justify-between gap-4">

          <div>

            <h2 className="text-lg font-bold text-slate-900">
              Current Application
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Manage your application in this session.
            </p>

          </div>

          <Clock size={22} className="text-slate-400" />

        </div>

        {hasApplication ? (

          <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-6">

            <div className="flex flex-wrap items-center justify-between gap-4">

              <div className="flex min-w-0 items-center gap-4">

                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700">
                  <FileText size={27} />
                </div>

                <div className="min-w-0">

                  <h3 className="break-all text-sm font-bold text-slate-900">
                    {notificationFile?.name || 'Untitled Application'}
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    {uploadedCount} supporting document(s) selected
                  </p>

                </div>

              </div>

              <span className="rounded-full bg-amber-100 px-3 py-1.5 text-xs font-semibold text-amber-700">
                {readyForReview
                  ? 'Awaiting Verification'
                  : 'In Progress'}
              </span>

            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">

              <div className="rounded-xl border border-slate-200 bg-white p-4">

                <p className="text-xs text-slate-500">
                  Notification
                </p>

                <p className="mt-2 text-sm font-bold text-slate-800">
                  {hasNotification ? 'Uploaded' : 'Not Uploaded'}
                </p>

              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">

                <p className="text-xs text-slate-500">
                  Documents
                </p>

                <p className="mt-2 text-sm font-bold text-slate-800">
                  {uploadedCount} Selected
                </p>

              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">

                <p className="text-xs text-slate-500">
                  Verification
                </p>

                <p className="mt-2 text-sm font-bold text-amber-600">
                  Pending
                </p>

              </div>

            </div>

            <div className="mt-6 flex flex-wrap gap-3">

              <button
                onClick={continueApplication}
                className="flex items-center gap-2 rounded-xl bg-blue-950 px-5 py-3 text-xs font-semibold text-white transition hover:bg-teal-700"
              >
                Continue Application
                <ArrowRight size={16} />
              </button>

              <button
                onClick={() => navigate('/reports')}
                disabled={!readyForReview}
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-xs font-semibold text-slate-600 transition hover:border-teal-300 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <FileText size={16} />
                View Report
              </button>

            </div>

          </div>

        ) : (

          <div className="mt-6 rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-5 py-10 text-center">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm">

              <FileText size={28} className="text-slate-400" />

            </div>

            <h3 className="mt-4 text-sm font-bold text-slate-800">
              No application started yet
            </h3>

            <p className="mt-2 text-xs text-slate-500">
              Upload an official notification to begin reviewing
              your application.
            </p>

            <button
              onClick={() => navigate('/notification')}
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-900"
            >
              Start your first application
              <ArrowRight size={16} />
            </button>

          </div>

        )}

      </section>

      {/* RECENT ACTIVITY */}

      <section className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">

        <h2 className="text-lg font-bold text-slate-900">
          Session Activity
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Files currently selected in your workspace.
        </p>

        {hasApplication ? (

          <div className="mt-6 space-y-3">

            {hasNotification && (

              <div className="flex items-center gap-4 rounded-xl border border-slate-100 bg-slate-50 p-4">

                <div className="rounded-xl bg-teal-100 p-3 text-teal-700">
                  <FileText size={20} />
                </div>

                <div className="min-w-0 flex-1">

                  <h3 className="text-sm font-semibold text-slate-800">
                    Notification selected
                  </h3>

                  <p className="mt-1 truncate text-xs text-slate-500">
                    {notificationFile.name}
                  </p>

                </div>

                <CheckCircle2
                  size={19}
                  className="shrink-0 text-emerald-500"
                />

              </div>

            )}

            {Object.entries(documents)
              .filter(([, file]) => Boolean(file))
              .map(([type, file]) => (

                <div
                  key={type}
                  className="flex items-center gap-4 rounded-xl border border-slate-100 bg-slate-50 p-4"
                >

                  <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
                    <Files size={20} />
                  </div>

                  <div className="min-w-0 flex-1">

                    <h3 className="text-sm font-semibold text-slate-800">
                      {type}
                    </h3>

                    <p className="mt-1 truncate text-xs text-slate-500">
                      {file.name}
                    </p>

                  </div>

                  <CheckCircle2
                    size={19}
                    className="shrink-0 text-emerald-500"
                  />

                </div>

              ))}

          </div>

        ) : (

          <div className="mt-6 rounded-xl bg-slate-50 p-8 text-center">

            <Clock
              size={28}
              className="mx-auto text-slate-400"
            />

            <p className="mt-3 text-sm font-semibold text-slate-600">
              No activity yet
            </p>

            <p className="mt-2 text-xs text-slate-400">
              Your selected files will appear here.
            </p>

          </div>

        )}

      </section>

      {/* FOOTER */}

      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 py-5 text-xs text-slate-400">

        <p>© 2026 ONE PAGE SHORT</p>

        <p>
          AI-Powered Application Deficiency Detection System
        </p>

      </footer>

    </div>
  )
}

export default Dashboard