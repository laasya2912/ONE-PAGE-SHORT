import { Link } from 'react-router-dom'

import {
  ScanLine,
  ShieldCheck,
  ArrowRight,
  FileText,
  UploadCloud,
  ScanSearch,
  ClipboardCheck,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Fingerprint,
  CalendarClock,
  BookOpen,
  LockKeyhole,
} from 'lucide-react'

const features = [
  {
    icon: FileText,
    title: 'Intelligent Notification Analysis',
    description:
      'Understand official notifications, eligibility criteria and mandatory document requirements.',
  },
  {
    icon: ScanSearch,
    title: 'Smart Document Verification',
    description:
      'Identify missing documents, incorrect formats and potential application deficiencies.',
  },
  {
    icon: Fingerprint,
    title: 'Information Consistency',
    description:
      'Detect potential mismatches in applicant information across submitted documents.',
  },
  {
    icon: ShieldCheck,
    title: 'Photo & Signature Validation',
    description:
      'Check photographs and signatures against notification-specific requirements.',
  },
  {
    icon: CalendarClock,
    title: 'Important Deadlines',
    description:
      'Identify application deadlines and correction windows mentioned in official notifications.',
  },
  {
    icon: BookOpen,
    title: 'Evidence-Based Recommendations',
    description:
      'Understand why an issue was flagged and how to correct it before submission.',
  },
]

const steps = [
  {
    number: '01',
    icon: FileText,
    title: 'Upload Notification',
    description: 'Upload the official recruitment or admission notification.',
  },
  {
    number: '02',
    icon: UploadCloud,
    title: 'Submit Documents',
    description: 'Add your certificates, photograph and signature.',
  },
  {
    number: '03',
    icon: ScanSearch,
    title: 'AI Verification',
    description: 'Review potential deficiencies and eligibility issues.',
  },
  {
    number: '04',
    icon: ClipboardCheck,
    title: 'Get Your Report',
    description: 'Receive actionable recommendations and a downloadable report.',
  },
]

function Landing() {
  return (
    <div className="min-h-screen bg-white text-slate-900">

      {/* NAVIGATION */}

      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-5">

          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0b1730] text-teal-400">
              <ScanLine size={25} />
            </div>

            <div>
              <h1 className="text-lg font-extrabold tracking-tight">
                ONE PAGE
                <span className="text-teal-600"> SHORT</span>
              </h1>

              <p className="text-[10px] font-medium tracking-wider text-slate-500">
                AI APPLICATION VERIFICATION
              </p>
            </div>
          </Link>

          <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#features" className="hover:text-teal-600">
              Features
            </a>

            <a href="#how-it-works" className="hover:text-teal-600">
              How It Works
            </a>

            <a href="#about" className="hover:text-teal-600">
              About
            </a>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="rounded-xl px-4 py-3 text-sm font-semibold hover:bg-slate-100"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="hidden items-center gap-2 rounded-xl bg-[#0b1730] px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-700 sm:flex"
            >
              Get Started
              <ArrowRight size={16} />
            </Link>
          </div>
        </nav>
      </header>

      {/* HERO SECTION */}

      <section className="relative overflow-hidden bg-[#0b1730] text-white">

        <div className="absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full bg-teal-500/10 blur-3xl" />

        <div className="absolute -bottom-40 -left-40 h-[450px] w-[450px] rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-2 lg:py-32">

          {/* HERO CONTENT */}

          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-teal-400/20 bg-teal-400/10 px-4 py-2 text-xs font-semibold text-teal-300">
              <Sparkles size={15} />
              AI-POWERED APPLICATION VERIFICATION
            </div>

            <h2 className="text-5xl font-extrabold leading-tight tracking-tight lg:text-6xl">
              Don't let one
              <span className="block text-teal-400">
                missing page
              </span>
              cost you an opportunity.
            </h2>

            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-300">
              Detect potential application deficiencies,
              understand official requirements and correct
              avoidable documentation mistakes before
              submitting your application.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">

              <Link
                to="/register"
                className="flex items-center gap-3 rounded-xl bg-teal-400 px-7 py-4 font-bold text-[#0b1730] transition hover:bg-teal-300"
              >
                Start Verification
                <ArrowRight size={20} />
              </Link>

              <a
                href="#how-it-works"
                className="rounded-xl border border-white/20 px-7 py-4 font-semibold transition hover:bg-white/10"
              >
                How It Works
              </a>

            </div>

            <div className="mt-9 flex flex-wrap gap-5 text-xs text-slate-400">

              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-teal-400" />
                Requirement Analysis
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-teal-400" />
                Document Checks
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-teal-400" />
                AI Recommendations
              </span>

            </div>
          </div>

          {/* VERIFICATION PREVIEW */}

          <div className="relative rounded-3xl border border-white/10 bg-white/5 p-4 shadow-2xl backdrop-blur-xl sm:p-6">

            <div className="rounded-2xl bg-white p-6 text-slate-900">

              <div className="flex items-center justify-between gap-3">

                <div className="flex items-center gap-3">

                  <div className="rounded-xl bg-teal-50 p-3 text-teal-600">
                    <ShieldCheck size={26} />
                  </div>

                  <div>
                    <h3 className="font-bold">
                      Application Verification
                    </h3>

                    <p className="mt-1 text-xs text-slate-500">
                      Illustrative preview
                    </p>
                  </div>

                </div>

                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                  Demo
                </span>

              </div>

              <div className="mt-7 rounded-xl bg-slate-50 p-5">

                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold">
                    Document Review
                  </p>

                  <span className="text-sm font-bold text-teal-600">
                    4 of 6 checked
                  </span>
                </div>

                <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-200">
                  <div className="h-full w-2/3 rounded-full bg-teal-500" />
                </div>

              </div>

              <div className="mt-6 space-y-3">

                {[
                  {
                    name: 'Educational Certificate',
                    status: 'Passed',
                    passed: true,
                  },
                  {
                    name: 'Identity Proof',
                    status: 'Passed',
                    passed: true,
                  },
                  {
                    name: 'Photograph',
                    status: 'Needs Review',
                    passed: false,
                  },
                  {
                    name: 'Signature',
                    status: 'Passed',
                    passed: true,
                  },
                ].map((item) => (

                  <div
                    key={item.name}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 p-4"
                  >

                    <div className="flex items-center gap-3">

                      {item.passed ? (
                        <CheckCircle2
                          size={20}
                          className="shrink-0 text-emerald-500"
                        />
                      ) : (
                        <AlertCircle
                          size={20}
                          className="shrink-0 text-amber-500"
                        />
                      )}

                      <span className="text-sm font-medium">
                        {item.name}
                      </span>

                    </div>

                    <span
                      className={`text-xs font-semibold ${
                        item.passed
                          ? 'text-emerald-600'
                          : 'text-amber-600'
                      }`}
                    >
                      {item.status}
                    </span>

                  </div>

                ))}

              </div>

              <div className="mt-5 rounded-xl border border-amber-100 bg-amber-50 p-4">

                <div className="flex items-center gap-2 text-sm font-bold text-amber-700">
                  <AlertCircle size={17} />
                  Correction Recommended
                </div>

                <p className="mt-2 text-xs leading-6 text-amber-800">
                  Example: Check whether your photograph
                  dimensions match the official notification.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* FEATURES */}

      <section
        id="features"
        className="scroll-mt-24 bg-slate-50 px-6 py-24"
      >

        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-14 max-w-3xl text-center">

            <p className="text-xs font-bold tracking-[0.2em] text-teal-600">
              SMART APPLICATION REVIEW
            </p>

            <h2 className="mt-4 text-4xl font-extrabold tracking-tight">
              Everything you need to review your application
            </h2>

            <p className="mt-5 leading-7 text-slate-500">
              A single workspace designed to identify avoidable
              documentation mistakes before submission.
            </p>

          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {features.map((feature) => {

              const Icon = feature.icon

              return (
                <div
                  key={feature.title}
                  className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-xl"
                >

                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                    <Icon size={26} />
                  </div>

                  <h3 className="mt-6 text-lg font-bold">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {feature.description}
                  </p>

                </div>
              )

            })}

          </div>

        </div>

      </section>

      {/* HOW IT WORKS */}

      <section
        id="how-it-works"
        className="scroll-mt-24 px-6 py-24"
      >

        <div className="mx-auto max-w-7xl">

          <div className="mb-14 text-center">

            <p className="text-xs font-bold tracking-[0.2em] text-teal-600">
              SIMPLE WORKFLOW
            </p>

            <h2 className="mt-4 text-4xl font-extrabold">
              Four steps towards a better application
            </h2>

          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {steps.map((step) => {

              const Icon = step.icon

              return (
                <div
                  key={step.number}
                  className="relative rounded-2xl border border-slate-200 p-7"
                >

                  <span className="absolute right-6 top-5 text-5xl font-extrabold text-slate-100">
                    {step.number}
                  </span>

                  <div className="relative flex h-14 w-14 items-center justify-center rounded-xl bg-[#0b1730] text-teal-400">
                    <Icon size={25} />
                  </div>

                  <h3 className="mt-7 font-bold">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {step.description}
                  </p>

                </div>
              )

            })}

          </div>

        </div>

      </section>

      {/* ABOUT */}

      <section
        id="about"
        className="scroll-mt-24 bg-slate-50 px-6 py-20"
      >

        <div className="mx-auto max-w-5xl rounded-3xl border border-slate-200 bg-white p-8 text-center sm:p-14">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50 text-teal-600">
            <LockKeyhole size={30} />
          </div>

          <h2 className="mt-6 text-3xl font-extrabold">
            Your preparation deserves a fair opportunity.
          </h2>

          <p className="mx-auto mt-5 max-w-3xl leading-8 text-slate-500">
            ONE PAGE SHORT is designed to help applicants
            identify potential documentation errors and
            understand application requirements. Our goal
            is to reduce avoidable mistakes and make the
            application process more accessible.
          </p>

          <p className="mx-auto mt-5 max-w-2xl text-xs leading-6 text-slate-400">
            This platform is an application review assistant.
            It does not replace official verification or
            guarantee application acceptance.
          </p>

        </div>

      </section>

      {/* CALL TO ACTION */}

      <section className="bg-[#0b1730] px-6 py-20 text-center text-white">

        <h2 className="text-4xl font-extrabold">
          Ready to review your application?
        </h2>

        <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-400">
          Understand your requirements, review your documents
          and identify potential issues before submission.
        </p>

        <Link
          to="/register"
          className="mx-auto mt-8 inline-flex items-center gap-3 rounded-xl bg-teal-400 px-8 py-4 font-bold text-[#0b1730] transition hover:bg-teal-300"
        >
          Get Started
          <ArrowRight size={20} />
        </Link>

      </section>

      {/* FOOTER */}

      <footer className="border-t border-slate-200 bg-white px-6 py-8">

        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5">

          <div className="flex items-center gap-3">

            <ScanLine size={25} className="text-teal-600" />

            <span className="font-extrabold">
              ONE PAGE
              <span className="text-teal-600"> SHORT</span>
            </span>

          </div>

          <p className="text-xs text-slate-500">
            © 2026 ONE PAGE SHORT. All rights reserved.
          </p>

          <p className="text-xs text-slate-500">
            AI-Powered Application Verification
          </p>

        </div>

      </footer>

    </div>
  )
}

export default Landing