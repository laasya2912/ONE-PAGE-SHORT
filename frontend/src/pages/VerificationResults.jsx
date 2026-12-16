import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import {
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  FileText,
  Files,
  ShieldCheck,
  ScanSearch,
  Sparkles,
  Clock,
  ClipboardCheck,
  AlertTriangle,
  BookOpen,
  Info,
  Eye,
  ListFilter,
} from 'lucide-react'

const documentTypes = [
  'Educational Certificate',
  'Caste Certificate',
  'Income Certificate',
  'Identity Proof',
  'Photograph',
  'Signature',
]

function VerificationResults({ documents, notificationFile }) {
  const navigate = useNavigate()

  const [filter, setFilter] = useState('All')

  const uploadedCount = documentTypes.filter(
    (type) => documents[type]
  ).length

  

  

  const filteredDocuments = documentTypes.filter((type) => {
    if (filter === 'Uploaded') {
      return Boolean(documents[type])
    }

    if (filter === 'Not Uploaded') {
      return !documents[type]
    }

    return true
  })

  const analysisTypes = [
    {
      title: 'Document Deficiency Detection',
      description:
        'Identify missing mandatory documents based on the official notification.',
      icon: Files,
      color: 'bg-blue-50 text-blue-700',
    },
    {
      title: 'Eligibility Verification',
      description:
        'Compare qualifications, age and applicable eligibility conditions.',
      icon: ClipboardCheck,
      color: 'bg-violet-50 text-violet-700',
    },
    {
      title: 'Information Consistency',
      description:
        'Detect potential name, date of birth and personal information mismatches.',
      icon: ScanSearch,
      color: 'bg-amber-50 text-amber-700',
    },
    {
      title: 'Photograph & Signature',
      description:
        'Check image specifications against notification requirements.',
      icon: ShieldCheck,
      color: 'bg-teal-50 text-teal-700',
    },
  ]

  const previewFile = (file) => {
    if (!file) return

    const url = URL.createObjectURL(file)

    window.open(url, '_blank', 'noopener,noreferrer')

    setTimeout(() => URL.revokeObjectURL(url), 60000)
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8">

      {/* Page Header */}
      <section>

        <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-4 py-2 text-xs font-bold text-teal-700">
          <ShieldCheck size={16} />
          STEP 03 — VERIFICATION
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
          Application Verification
        </h1>

        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-500">
          Review your submitted documents, application requirements
          and potential deficiencies before final submission.
        </p>

      </section>

      

      {/* Verification Status Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-950 via-blue-900 to-teal-800 p-8 text-white shadow-lg">

        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/10" />

        <div className="relative flex flex-wrap items-center justify-between gap-6">

          <div className="max-w-2xl">

            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-teal-200">
              <Clock size={15} />
              AI Verification Pending
            </div>

            <h2 className="mt-5 text-2xl font-bold lg:text-3xl">
              Your Application Review
            </h2>

           <p className="mt-3 text-sm leading-7 text-blue-100">
  Review your application documents, eligibility requirements
  and potential deficiencies before final submission.
  Your application is awaiting verification.
</p>

          </div>

          <div className="hidden rounded-3xl border border-white/20 bg-white/10 p-6 lg:block">
            <ScanSearch
              size={80}
              strokeWidth={1.3}
              className="text-teal-200"
            />
          </div>

        </div>

      </section>

      {/* Overview Cards */}
      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

        {/* Uploaded Documents */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="flex items-center justify-between gap-3">

            <p className="text-sm font-semibold text-slate-500">
              Documents Uploaded
            </p>

            <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
              <Files size={22} />
            </div>

          </div>

          <h2 className="mt-5 text-3xl font-bold text-slate-900">
            {uploadedCount}
          </h2>

          <p className="mt-2 text-xs text-slate-500">
            Files selected for review
          </p>

        </div>

       {/* Deficiencies Detected */}
<div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

  <div className="flex items-center justify-between gap-3">

    <p className="text-sm font-semibold text-slate-500">
      Deficiencies Detected
    </p>

    <div className="rounded-xl bg-amber-50 p-3 text-amber-700">
      <AlertCircle size={22} />
    </div>

  </div>

  <h2 className="mt-5 text-3xl font-bold text-slate-900">
    —
  </h2>

  <p className="mt-2 text-xs text-slate-500">
    Awaiting verification
  </p>

</div>
        {/* Notification Status */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="flex items-center justify-between gap-3">

            <p className="text-sm font-semibold text-slate-500">
              Notification
            </p>

            <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
              <FileText size={22} />
            </div>

          </div>

          <h2
            className={`mt-5 text-xl font-bold ${
              notificationFile
                ? 'text-teal-700'
                : 'text-amber-700'
            }`}
          >
            {notificationFile ? 'Uploaded' : 'Not Uploaded'}
          </h2>

          <p className="mt-2 text-xs text-slate-500">
            Official notification status
          </p>

        </div>

        {/* AI Status */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="flex items-center justify-between gap-3">

            <p className="text-sm font-semibold text-slate-500">
              AI Analysis
            </p>

            <div className="rounded-xl bg-violet-50 p-3 text-violet-700">
              <Sparkles size={22} />
            </div>

          </div>

          <h2 className="mt-5 text-xl font-bold text-slate-700">
            Pending
          </h2>

          <p className="mt-2 text-xs text-slate-500">
            Verification not yet performed
          </p>

        </div>

      </section>

      {/* Notification Information */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

        <h2 className="text-lg font-bold text-slate-900">
          Application Notification
        </h2>

        {notificationFile ? (

          <div className="mt-5 flex flex-wrap items-center gap-4 rounded-xl border border-teal-100 bg-teal-50 p-4">

            <div className="rounded-xl bg-white p-3 text-teal-700">
              <FileText size={26} />
            </div>

            <div className="min-w-0 flex-1">

              <p className="truncate text-sm font-bold text-slate-800">
                {notificationFile.name}
              </p>

              <p className="mt-1 text-xs text-slate-500">
                {(notificationFile.size / 1024 / 1024).toFixed(2)} MB
                · PDF Document
              </p>

            </div>

            <button
              onClick={() => previewFile(notificationFile)}
              className="flex items-center gap-2 rounded-lg border border-teal-200 bg-white px-4 py-2.5 text-xs font-semibold text-teal-700 hover:bg-teal-100"
            >
              <Eye size={17} />
              Preview
            </button>

          </div>

        ) : (

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-amber-50 p-4">

            <p className="text-sm text-amber-800">
              No official notification has been selected.
            </p>

            <button
              onClick={() => navigate('/notification')}
              className="rounded-lg bg-blue-950 px-4 py-2 text-xs font-semibold text-white"
            >
              Upload Notification
            </button>

          </div>

        )}

      </section>

      {/* Document Checklist */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

        <div className="flex flex-wrap items-center justify-between gap-4">

          <div>

            <h2 className="text-lg font-bold text-slate-900">
              Document Checklist
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Review the files selected for your application.
            </p>

          </div>

          <div className="flex items-center gap-2">

            <ListFilter size={17} className="text-slate-400" />

            <select
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
              aria-label="Filter documents"
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600 outline-none"
            >
              <option value="All">All Documents</option>
              <option value="Uploaded">Uploaded</option>
              <option value="Not Uploaded">Not Uploaded</option>
            </select>

          </div>

        </div>

        <div className="mt-6 space-y-3">

          {filteredDocuments.map((type) => {

            const uploaded = Boolean(documents[type])

            return (
              <div
                key={type}
                className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 p-4 transition hover:bg-slate-50"
              >

                <div className="flex min-w-0 flex-1 items-center gap-4">

                  <div
                    className={`shrink-0 rounded-xl p-3 ${
                      uploaded
                        ? 'bg-teal-50 text-teal-700'
                        : 'bg-slate-100 text-slate-400'
                    }`}
                  >
                    {uploaded ? (
                      <CheckCircle2 size={22} />
                    ) : (
                      <FileText size={22} />
                    )}
                  </div>

                  <div className="min-w-0">

                    <h3 className="text-sm font-bold text-slate-800">
                      {type}
                    </h3>

                    <p className="mt-1 truncate text-xs text-slate-500">
                      {uploaded
                        ? documents[type].name
                        : 'No file selected'}
                    </p>

                  </div>

                </div>

                <div className="flex items-center gap-3">

                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                      uploaded
                        ? 'bg-teal-50 text-teal-700'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {uploaded ? 'Uploaded' : 'Not Uploaded'}
                  </span>

                  {uploaded && (
                    <button
                      onClick={() => previewFile(documents[type])}
                      title="Preview document"
                      aria-label={`Preview ${type}`}
                      className="rounded-lg p-2 text-slate-400 hover:bg-teal-50 hover:text-teal-700"
                    >
                      <Eye size={18} />
                    </button>
                  )}

                </div>

              </div>
            )
          })}

          {filteredDocuments.length === 0 && (
            <div className="rounded-xl bg-slate-50 p-8 text-center text-sm text-slate-500">
              No documents match the selected filter.
            </div>
          )}

        </div>

        <div className="mt-5 flex items-start gap-3 rounded-xl bg-blue-50 p-4">

          <Info size={19} className="shrink-0 text-blue-700" />

          <p className="text-xs leading-6 text-blue-800">
            Not every document category is mandatory. Actual requirements
            depend on the official notification and applicant eligibility.
          </p>

        </div>

      </section>

      {/* AI Analysis Sections */}
      <section>

        <div className="mb-5 flex items-center gap-3">

          <div className="rounded-xl bg-violet-50 p-3 text-violet-700">
            <Sparkles size={23} />
          </div>

          <div>

            <h2 className="text-lg font-bold text-slate-900">
              AI Verification Analysis
            </h2>

            <p className="mt-1 text-xs text-slate-500">
  Application requirements and document validation
</p>

          </div>

        </div>

        <div className="grid gap-5 md:grid-cols-2">

          {analysisTypes.map((analysis) => {

            const Icon = analysis.icon

            return (
              <div
                key={analysis.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >

                <div className="flex items-center justify-between gap-3">

                  <div className={`rounded-xl p-3 ${analysis.color}`}>
                    <Icon size={24} />
                  </div>

                  <span className="flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-500">
                    <Clock size={13} />
                    Pending
                  </span>

                </div>

                <h3 className="mt-5 text-base font-bold text-slate-900">
                  {analysis.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {analysis.description}
                </p>


              </div>
            )
          })}

        </div>

      </section>

      {/* AI Recommendations */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
            <Sparkles size={23} />
          </div>

          <div>

            <h2 className="text-lg font-bold text-slate-900">
              AI Recommendations
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Suggested corrections and next steps
            </p>

          </div>

        </div>

        <div className="mt-6 rounded-xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center">

          <Sparkles size={30} className="mx-auto text-slate-400" />

          <h3 className="mt-4 text-sm font-bold text-slate-700">
            Recommendations not generated yet
          </h3>

          <p className="mt-2 text-xs leading-6 text-slate-500">
            Personalized recommendations will appear here after
            the application documents have been analysed.
          </p>

        </div>

      </section>

      {/* Source References */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
            <BookOpen size={23} />
          </div>

          <div>

            <h2 className="text-lg font-bold text-slate-900">
              Notification Source References
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Evidence-based verification
            </p>

          </div>

        </div>

        <div className="mt-5 rounded-xl bg-slate-50 p-5">

          <p className="text-sm leading-6 text-slate-500">
            Relevant notification clauses, page numbers and supporting
            evidence will appear here after AI analysis.
          </p>

        </div>

      </section>

     {/* Verification Disclaimer */}
<div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">

  <AlertTriangle
    size={20}
    className="mt-0.5 shrink-0 text-amber-600"
  />

  <div>

    <h3 className="text-sm font-bold text-amber-900">
      Important Notice
    </h3>

    <p className="mt-1 text-xs leading-6 text-amber-800">
      Always cross-check your application with the official
      notification. Verification findings are advisory and
      do not guarantee application acceptance.
    </p>

  </div>

</div>

      {/* Navigation */}
      <section className="flex flex-wrap items-center justify-between gap-4">

        <button
          onClick={() => navigate('/documents')}
          className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-100"
        >
          <ArrowLeft size={18} />
          Edit Documents
        </button>

        <button
          onClick={() => navigate('/reports')}
          disabled={!notificationFile || uploadedCount === 0}
          className="flex items-center gap-2 rounded-xl bg-blue-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-900 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          View Preliminary Report
          <ArrowRight size={18} />
        </button>

      </section>

    </div>
  )
}

export default VerificationResults