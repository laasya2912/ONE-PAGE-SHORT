import { useNavigate } from 'react-router-dom'
import {
  FileText,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  Clock,
  UploadCloud,
  Files,
  ScanSearch,
  Download,
  Sparkles,
  Plus,
  LockKeyhole,
  ChevronRight,
} from 'lucide-react'

import StatCard from '../components/StatCard'

function Dashboard() {
  const navigate = useNavigate()

  const steps = [
    {
      title: 'Upload Notification',
      description: 'Upload the official recruitment notification.',
      icon: FileText,
      color: 'bg-blue-50 text-blue-700',
    },
    {
      title: 'Submit Documents',
      description: 'Add your certificates and supporting documents.',
      icon: Files,
      color: 'bg-violet-50 text-violet-700',
    },
    {
      title: 'AI Verification',
      description: 'Identify missing documents and potential errors.',
      icon: ScanSearch,
      color: 'bg-amber-50 text-amber-700',
    },
    {
      title: 'Get Your Report',
      description: 'Review findings and recommended corrections.',
      icon: Download,
      color: 'bg-emerald-50 text-emerald-700',
    },
  ]

  return (
    <div className="space-y-8">

      {/* Welcome Section */}
      <section className="flex flex-wrap items-center justify-between gap-4">

        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-widest text-teal-600">
            Applicant Workspace
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Welcome back, Applicant
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Verify your documents and submit your applications with confidence.
          </p>
        </div>

        <button
          onClick={() => navigate('/notification')}
          className="flex items-center gap-2 rounded-xl bg-blue-950 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-900"
        >
          <Plus size={18} />
          New Verification
        </button>

      </section>

      {/* Statistics */}
      <section>

        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">
            Verification Overview
          </h2>

          <span className="rounded-lg bg-slate-100 px-3 py-1 text-xs text-slate-500">
            Demo Data
          </span>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

          <StatCard
            title="Applications"
            value="04"
            description="Total applications reviewed"
            icon={FileText}
            color="bg-blue-50 text-blue-700"
          />

          <StatCard
            title="Verified Documents"
            value="18"
            description="Documents passed validation"
            icon={ShieldCheck}
            color="bg-emerald-50 text-emerald-700"
          />

          <StatCard
            title="Issues Detected"
            value="03"
            description="Items requiring attention"
            icon={AlertTriangle}
            color="bg-amber-50 text-amber-700"
          />

          <StatCard
            title="Ready for Review"
            value="02"
            description="Applications with no detected issues"
            icon={CheckCircle2}
            color="bg-teal-50 text-teal-700"
          />

        </div>
      </section>

      {/* Main Verification Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-950 via-blue-900 to-teal-800 p-8 text-white shadow-lg lg:p-10">

        {/* Decorative Elements */}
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
              onClick={() => navigate('/notification')}
              className="mt-7 flex items-center gap-3 rounded-xl bg-teal-400 px-6 py-3.5 text-sm font-bold text-blue-950 transition hover:bg-teal-300"
            >
              Start Verification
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

      {/* Quick Actions */}
      <section>

        <h2 className="mb-4 text-lg font-bold text-slate-900">
          Quick Actions
        </h2>

        <div className="grid gap-5 md:grid-cols-3">

          {[
            {
              title: 'Upload Notification',
              description: 'Add official application requirements.',
              icon: UploadCloud,
              path: '/notification',
              color: 'bg-blue-50 text-blue-700',
            },
            {
              title: 'Manage Documents',
              description: 'Upload and review your documents.',
              icon: Files,
              path: '/documents',
              color: 'bg-teal-50 text-teal-700',
            },
            {
              title: 'View Reports',
              description: 'Access your verification report.',
              icon: FileText,
              path: '/reports',
              color: 'bg-violet-50 text-violet-700',
            },
          ].map((action) => (

            <button
              key={action.title}
              onClick={() => navigate(action.path)}
              className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:border-teal-300 hover:shadow-md"
            >

              <div className={`rounded-xl p-3 ${action.color}`}>
                <action.icon size={24} />
              </div>

              <div className="flex-1">
                <h3 className="text-sm font-bold text-slate-900">
                  {action.title}
                </h3>

                <p className="mt-1 text-xs leading-5 text-slate-500">
                  {action.description}
                </p>
              </div>

              <ChevronRight
                size={18}
                className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-teal-600"
              />

            </button>

          ))}

        </div>
      </section>

      {/* How It Works */}
      <section className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">

        <h2 className="text-lg font-bold text-slate-900">
          How It Works
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Four simple steps to review your application.
        </p>

        <div className="mt-7 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

          {steps.map((step, index) => (

            <div
              key={step.title}
              className="relative rounded-2xl border border-slate-100 bg-slate-50 p-5 transition hover:border-teal-200"
            >

              <span className="absolute right-4 top-4 text-2xl font-bold text-slate-300">
                0{index + 1}
              </span>

              <div className={`inline-flex rounded-xl p-3 ${step.color}`}>
                <step.icon size={25} />
              </div>

              <h3 className="mt-4 text-sm font-bold text-slate-900">
                {step.title}
              </h3>

              <p className="mt-2 text-xs leading-6 text-slate-500">
                {step.description}
              </p>

            </div>

          ))}

        </div>

      </section>

      {/* Recent Activity */}
      <section className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">

        <div className="flex items-center justify-between">

          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Recent Activity
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Track your recent verification checks.
            </p>
          </div>

          <Clock size={22} className="text-slate-400" />

        </div>

        <div className="mt-6 rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-5 py-10 text-center">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm">
            <FileText size={28} className="text-slate-400" />
          </div>

          <h3 className="mt-4 text-sm font-bold text-slate-800">
            No verification history yet
          </h3>

          <p className="mt-2 text-xs text-slate-500">
            Your completed verification checks will appear here.
          </p>

          <button
            onClick={() => navigate('/notification')}
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-900"
          >
            Start your first verification
            <ArrowRight size={16} />
          </button>

        </div>

      </section>

      {/* Important Information */}
      <section className="flex items-start gap-4 rounded-2xl border border-teal-100 bg-teal-50 p-5">

        <LockKeyhole
          size={22}
          className="mt-1 shrink-0 text-teal-700"
        />

        <div>
          <h3 className="text-sm font-bold text-teal-900">
            Application Review Assistant
          </h3>

          <p className="mt-1 text-xs leading-6 text-teal-800">
            ONE PAGE SHORT helps identify potential application deficiencies.
            Always cross-check the official notification before submitting
            your application. Verification does not guarantee acceptance.
          </p>
        </div>

      </section>

      {/* Footer */}
      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 py-5 text-xs text-slate-400">

        <p>© 2026 ONE PAGE SHORT</p>

        <p>AI-Powered Application Deficiency Detection System</p>

      </footer>

    </div>
  )
}

export default Dashboard