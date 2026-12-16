import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import {
  UploadCloud,
  FileText,
  X,
  ArrowRight,
  ArrowLeft,
  GraduationCap,
  BadgeCheck,
  Wallet,
  IdCard,
  Image,
  PenLine,
  CheckCircle2,
  AlertCircle,
  Eye,
  RefreshCw,
  Info,
  Files,
  ShieldCheck,
} from 'lucide-react'

const documentTypes = [
  {
    name: 'Educational Certificate',
    description: 'Marksheets, degree or qualification certificates.',
    icon: GraduationCap,
    color: 'bg-blue-50 text-blue-700',
    formats: ['application/pdf', 'image/jpeg', 'image/png'],
    accept: '.pdf,.jpg,.jpeg,.png',
    formatLabel: 'PDF, JPG, PNG',
  },
  {
    name: 'Caste Certificate',
    description: 'Category or reservation certificate, if applicable.',
    icon: BadgeCheck,
    color: 'bg-violet-50 text-violet-700',
    formats: ['application/pdf', 'image/jpeg', 'image/png'],
    accept: '.pdf,.jpg,.jpeg,.png',
    formatLabel: 'PDF, JPG, PNG',
  },
  {
    name: 'Income Certificate',
    description: 'Income or financial eligibility certificate, if applicable.',
    icon: Wallet,
    color: 'bg-amber-50 text-amber-700',
    formats: ['application/pdf', 'image/jpeg', 'image/png'],
    accept: '.pdf,.jpg,.jpeg,.png',
    formatLabel: 'PDF, JPG, PNG',
  },
  {
    name: 'Identity Proof',
    description: 'Aadhaar card or other accepted identity document.',
    icon: IdCard,
    color: 'bg-teal-50 text-teal-700',
    formats: ['application/pdf', 'image/jpeg', 'image/png'],
    accept: '.pdf,.jpg,.jpeg,.png',
    formatLabel: 'PDF, JPG, PNG',
  },
  {
    name: 'Photograph',
    description: 'Recent photograph for your application.',
    icon: Image,
    color: 'bg-pink-50 text-pink-700',
    formats: ['image/jpeg', 'image/png'],
    accept: '.jpg,.jpeg,.png',
    formatLabel: 'JPG, PNG',
  },
  {
    name: 'Signature',
    description: 'Scanned image of your handwritten signature.',
    icon: PenLine,
    color: 'bg-emerald-50 text-emerald-700',
    formats: ['image/jpeg', 'image/png'],
    accept: '.jpg,.jpeg,.png',
    formatLabel: 'JPG, PNG',
  },
]

function DocumentUpload({ documents, setDocuments }) {
  const navigate = useNavigate()

  const [errors, setErrors] = useState({})
  const [dragging, setDragging] = useState(null)

  const steps = [
    'Notification',
    'Documents',
    'Verification',
    'Report',
  ]

  const uploadedCount = documentTypes.filter(
    (type) => documents[type.name]
  ).length

  const progress = Math.round(
    (uploadedCount / documentTypes.length) * 100
  )

  const setFileError = (name, message) => {
    setErrors((previous) => ({
      ...previous,
      [name]: message,
    }))
  }

  const handleFileChange = (type, file) => {
    if (!file) return

    setFileError(type.name, '')

    if (!type.formats.includes(file.type)) {
      setFileError(
        type.name,
        `Invalid format. Accepted formats: ${type.formatLabel}.`
      )
      return
    }

    if (file.size === 0) {
      setFileError(type.name, 'The selected file is empty.')
      return
    }

    if (file.size > 10 * 1024 * 1024) {
      setFileError(
        type.name,
        'File size exceeds the 10 MB upload limit.'
      )
      return
    }

    setDocuments((previous) => ({
      ...previous,
      [type.name]: file,
    }))
  }

  const removeFile = (name) => {
    setDocuments((previous) => {
      const updated = { ...previous }
      delete updated[name]
      return updated
    })

    setFileError(name, '')
  }

  const previewFile = (file) => {
    if (!file) return

    const url = URL.createObjectURL(file)

    window.open(url, '_blank', 'noopener,noreferrer')

    setTimeout(() => URL.revokeObjectURL(url), 60000)
  }

  const handleDrop = (event, type) => {
    event.preventDefault()
    setDragging(null)

    if (event.dataTransfer.files.length > 1) {
      setFileError(
        type.name,
        'Please select one file for this document category.'
      )
      return
    }

    handleFileChange(type, event.dataTransfer.files[0])
  }

  const formatSize = (size) => {
    if (size < 1024 * 1024) {
      return `${(size / 1024).toFixed(1)} KB`
    }

    return `${(size / 1024 / 1024).toFixed(2)} MB`
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8">

      {/* Page Header */}
      <section>

        <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-4 py-2 text-xs font-bold text-teal-700">
          <Files size={15} />
          STEP 02 — DOCUMENTS
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
          Upload Your Documents
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">
          Add the certificates, identity documents, photograph and
          signature relevant to your application.
        </p>

      </section>

      {/* Progress Tracker */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

        <div className="grid grid-cols-4 gap-2">

          {steps.map((step, index) => (

            <div key={step} className="relative text-center">

              {index < steps.length - 1 && (
                <div
                  className={`absolute left-[60%] top-5 h-0.5 w-[80%] ${
                    index === 0
                      ? 'bg-teal-500'
                      : 'bg-slate-200'
                  }`}
                />
              )}

              <div
                className={`relative z-10 mx-auto flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold ${
                  index === 0
                    ? 'bg-teal-100 text-teal-700'
                    : index === 1
                    ? 'bg-teal-600 text-white shadow-md'
                    : 'bg-slate-100 text-slate-400'
                }`}
              >
                {index === 0
                  ? <CheckCircle2 size={21} />
                  : index + 1}
              </div>

              <p
                className={`mt-3 text-xs font-semibold ${
                  index <= 1
                    ? 'text-teal-700'
                    : 'text-slate-400'
                }`}
              >
                {step}
              </p>

            </div>

          ))}

        </div>

      </section>

      {/* Main Content */}
      <section className="grid items-start gap-6 xl:grid-cols-3">

        {/* Document Upload Section */}
        <div className="space-y-6 xl:col-span-2">

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <div className="flex flex-wrap items-center justify-between gap-3">

              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Application Documents
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Select the documents applicable to your application.
                </p>
              </div>

              <span className="rounded-lg bg-teal-50 px-3 py-2 text-xs font-bold text-teal-700">
                {uploadedCount} selected
              </span>

            </div>

            {/* Upload Cards */}
            <div className="mt-6 grid gap-5 md:grid-cols-2">

              {documentTypes.map((type) => {

                const Icon = type.icon
                const file = documents[type.name]

                return (
                  <div
                    key={type.name}
                    onDragOver={(event) => {
                      event.preventDefault()
                      setDragging(type.name)
                    }}
                    onDragLeave={() => setDragging(null)}
                    onDrop={(event) => handleDrop(event, type)}
                    className={`rounded-2xl border p-5 transition-all duration-200 ${
                      dragging === type.name
                        ? 'border-teal-500 bg-teal-50'
                        : file
                        ? 'border-teal-200 bg-teal-50/40'
                        : 'border-slate-200 bg-white hover:border-teal-300'
                    }`}
                  >

                    {/* Document Header */}
                    <div className="flex items-start gap-3">

                      <div className={`rounded-xl p-3 ${type.color}`}>
                        <Icon size={23} strokeWidth={1.8} />
                      </div>

                      <div className="min-w-0 flex-1">

                        <h3 className="text-sm font-bold text-slate-900">
                          {type.name}
                        </h3>

                        <p className="mt-1 text-xs leading-5 text-slate-500">
                          {type.description}
                        </p>

                      </div>

                      {file && (
                        <CheckCircle2
                          size={19}
                          className="shrink-0 text-teal-600"
                        />
                      )}

                    </div>

                    {/* Empty Upload Area */}
                    {!file && (

                      <label className="mt-5 flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 px-3 py-7 text-center transition hover:border-teal-400 hover:bg-teal-50">

                        <UploadCloud
                          size={28}
                          className="text-teal-600"
                        />

                        <span className="mt-3 text-xs font-bold text-slate-700">
                          Click or drag file here
                        </span>

                        <span className="mt-2 text-[10px] text-slate-400">
                          {type.formatLabel} · Max 10 MB
                        </span>

                        <input
                          type="file"
                          accept={type.accept}
                          className="hidden"
                          onChange={(event) => {
                            handleFileChange(
                              type,
                              event.target.files[0]
                            )
                            event.target.value = ''
                          }}
                        />

                      </label>

                    )}

                    {/* Selected File */}
                    {file && (

                      <div className="mt-5 rounded-xl border border-teal-100 bg-white p-3">

                        <div className="flex items-center gap-3">

                          <div className="rounded-lg bg-teal-50 p-2">
                            <FileText
                              size={21}
                              className="text-teal-700"
                            />
                          </div>

                          <div className="min-w-0 flex-1">

                            <p className="truncate text-xs font-semibold text-slate-800">
                              {file.name}
                            </p>

                            <p className="mt-1 text-[11px] text-slate-500">
                              {formatSize(file.size)}
                            </p>

                          </div>

                          <button
                            onClick={() => removeFile(type.name)}
                            aria-label={`Remove ${type.name}`}
                            className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                          >
                            <X size={17} />
                          </button>

                        </div>

                        <div className="mt-3 flex items-center gap-2 border-t border-slate-100 pt-3">

                          <button
                            onClick={() => previewFile(file)}
                            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-teal-50 hover:text-teal-700"
                          >
                            <Eye size={15} />
                            Preview
                          </button>

                          <label className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-teal-50 hover:text-teal-700">

                            <RefreshCw size={14} />
                            Replace

                            <input
                              type="file"
                              accept={type.accept}
                              className="hidden"
                              onChange={(event) => {
                                handleFileChange(
                                  type,
                                  event.target.files[0]
                                )
                                event.target.value = ''
                              }}
                            />

                          </label>

                        </div>

                      </div>

                    )}

                    {/* Inline Error */}
                    {errors[type.name] && (

                      <div
                        role="alert"
                        className="mt-3 flex items-start gap-2 rounded-lg bg-red-50 p-3"
                      >

                        <AlertCircle
                          size={16}
                          className="shrink-0 text-red-600"
                        />

                        <p className="text-xs leading-5 text-red-700">
                          {errors[type.name]}
                        </p>

                      </div>

                    )}

                  </div>
                )
              })}

            </div>

            {/* Important Note */}
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">

              <Info
                size={20}
                className="mt-0.5 shrink-0 text-blue-700"
              />

              <div>

                <h3 className="text-sm font-bold text-blue-900">
                  Upload only applicable documents
                </h3>

                <p className="mt-1 text-xs leading-6 text-blue-800">
                  Not every application requires all six document
                  categories. Actual mandatory requirements will be
                  identified from the official notification after
                  AI integration.
                </p>

              </div>

            </div>

            {/* Navigation Buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">

              <button
                onClick={() => navigate('/notification')}
                className="flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-100"
              >
                <ArrowLeft size={18} />
                Back
              </button>

              <button
                onClick={() => navigate('/verification')}
                disabled={uploadedCount === 0}
                className="flex items-center gap-2 rounded-xl bg-teal-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                Continue to Verification
                <ArrowRight size={18} />
              </button>

            </div>

          </div>

        </div>

        {/* Right Sidebar */}
        <div className="space-y-5">

          {/* Upload Summary */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
              <Files size={24} />
            </div>

            <h2 className="mt-4 text-lg font-bold text-slate-900">
              Upload Summary
            </h2>

            <p className="mt-2 text-xs leading-5 text-slate-500">
              Track the document categories you have selected.
            </p>

            <div className="mt-6 flex items-end justify-between">

              <span className="text-4xl font-bold text-slate-900">
                {uploadedCount}
                <span className="text-lg text-slate-400">
                  /{documentTypes.length}
                </span>
              </span>

              <span className="text-sm font-bold text-teal-700">
                {progress}%
              </span>

            </div>

            {/* Progress Bar */}
            <div
              role="progressbar"
              aria-label="Document categories selected"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
              className="mt-4 h-2.5 overflow-hidden rounded-full bg-slate-100"
            >

              <div
                className="h-full rounded-full bg-teal-500 transition-all duration-500"
                style={{ width: `${progress}%` }}
              />

            </div>

            <p className="mt-3 text-[11px] leading-5 text-slate-400">
              This indicates upload coverage, not application
              eligibility or verification accuracy.
            </p>

            {/* Document Checklist */}
            <div className="mt-6 space-y-4">

              {documentTypes.map((type) => (

                <div
                  key={type.name}
                  className="flex items-center gap-3"
                >

                  {documents[type.name] ? (

                    <CheckCircle2
                      size={19}
                      className="shrink-0 text-teal-600"
                    />

                  ) : (

                    <div className="h-[18px] w-[18px] shrink-0 rounded-full border-2 border-slate-300" />

                  )}

                  <span className="flex-1 text-xs font-medium text-slate-600">
                    {type.name}
                  </span>

                  <span
                    className={`text-[10px] font-semibold ${
                      documents[type.name]
                        ? 'text-teal-700'
                        : 'text-slate-400'
                    }`}
                  >
                    {documents[type.name]
                      ? 'Selected'
                      : 'Not added'}
                  </span>

                </div>

              ))}

            </div>

          </div>

          {/* Upload Guidelines */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <h2 className="text-base font-bold text-slate-900">
              Upload Guidelines
            </h2>

            <div className="mt-5 space-y-4">

              {[
                'Use clear and readable documents.',
                'Avoid cropped or blurry images.',
                'Ensure names and details are consistent.',
                'Use the latest valid certificates where required.',
                'Follow the official notification specifications.',
              ].map((guideline) => (

                <div
                  key={guideline}
                  className="flex items-start gap-2"
                >

                  <CheckCircle2
                    size={16}
                    className="mt-0.5 shrink-0 text-teal-600"
                  />

                  <p className="text-xs leading-5 text-slate-600">
                    {guideline}
                  </p>

                </div>

              ))}

            </div>

          </div>

          {/* Privacy Information */}
          <div className="rounded-2xl bg-gradient-to-br from-blue-950 to-teal-800 p-6 text-white">

            <ShieldCheck
              size={30}
              className="text-teal-300"
            />

            <h3 className="mt-4 text-base font-bold">
              Local Document Selection
            </h3>

            <p className="mt-3 text-xs leading-6 text-blue-100">
              In this frontend preview, selected documents remain
              in your browser session. No documents are currently
              transmitted to a backend server.
            </p>

          </div>

        </div>

      </section>

    </div>
  )
}

export default DocumentUpload