import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

import {
  FileText,
  UploadCloud,
  X,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Sparkles,
  CalendarDays,
  ClipboardCheck,
  FileSearch,
  Eye,
  RefreshCw,
  Info,
} from 'lucide-react'

function NotificationUpload({ file, setFile }) {
  const navigate = useNavigate()
  const inputRef = useRef(null)

  const [error, setError] = useState('')
  const [isDragging, setIsDragging] = useState(false)

  const validateFile = (selectedFile) => {
    if (!selectedFile) return

    setError('')

    const isPDF =
      selectedFile.type === 'application/pdf' ||
      (!selectedFile.type &&
        selectedFile.name.toLowerCase().endsWith('.pdf'))

    if (!isPDF) {
      setError('Invalid file format. Please upload a PDF document.')
      return
    }

    if (selectedFile.size === 0) {
      setError('The selected file is empty.')
      return
    }

    if (selectedFile.size > 20 * 1024 * 1024) {
      setError('File size exceeds 20 MB. Please choose a smaller PDF.')
      return
    }

    setFile(selectedFile)
  }

  const handleFileChange = (event) => {
    validateFile(event.target.files[0])
    event.target.value = ''
  }

  const handleDragOver = (event) => {
    event.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (event) => {
    event.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (event) => {
    event.preventDefault()
    setIsDragging(false)

    if (event.dataTransfer.files.length > 1) {
      setError('Please upload only one notification PDF.')
      return
    }

    validateFile(event.dataTransfer.files[0])
  }

  const removeFile = () => {
    setFile(null)
    setError('')
  }

  const previewFile = () => {
    if (!file) return

    const url = URL.createObjectURL(file)

    window.open(url, '_blank', 'noopener,noreferrer')

    setTimeout(() => URL.revokeObjectURL(url), 60000)
  }

  const steps = [
    'Notification',
    'Documents',
    'Verification',
    'Report',
  ]

  const analysisFeatures = [
    {
      title: 'Eligibility Requirements',
      description: 'Age limits, qualifications and eligibility conditions.',
      icon: ClipboardCheck,
      color: 'bg-blue-50 text-blue-700',
    },
    {
      title: 'Required Documents',
      description: 'Mandatory and conditionally required certificates.',
      icon: FileSearch,
      color: 'bg-violet-50 text-violet-700',
    },
    {
      title: 'Important Deadlines',
      description: 'Application dates and correction windows.',
      icon: CalendarDays,
      color: 'bg-amber-50 text-amber-700',
    },
    {
      title: 'Document Specifications',
      description: 'Photo, signature, file format and size requirements.',
      icon: ShieldCheck,
      color: 'bg-teal-50 text-teal-700',
    },
  ]

  return (
    <div className="mx-auto max-w-6xl space-y-8">

      {/* Page Header */}
      <section>

        <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-4 py-2 text-xs font-bold text-teal-700">
          <FileText size={15} />
          STEP 01 — NOTIFICATION
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
          Upload Official Notification
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">
          Start by uploading the official recruitment, admission,
          scholarship or examination notification containing your
          application requirements.
        </p>

      </section>

      {/* Progress Tracker */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

        <div className="grid grid-cols-4 gap-2">

          {steps.map((step, index) => (

            <div key={step} className="relative text-center">

              {index < steps.length - 1 && (
                <div className="absolute left-[60%] top-5 h-0.5 w-[80%] bg-slate-200" />
              )}

              <div
                className={`relative z-10 mx-auto flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold ${
                  index === 0
                    ? 'bg-teal-600 text-white shadow-md'
                    : 'bg-slate-100 text-slate-400'
                }`}
              >
                {index + 1}
              </div>

              <p
                className={`mt-3 text-xs font-semibold ${
                  index === 0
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

        {/* Upload Section */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-2 lg:p-8">

          <div className="mb-6">

            <h2 className="text-lg font-bold text-slate-900">
              Notification Document
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Upload the official PDF containing application instructions.
            </p>

          </div>

          <input
            ref={inputRef}
            type="file"
            accept=".pdf,application/pdf"
            onChange={handleFileChange}
            className="hidden"
          />

          {/* Drag and Drop Area */}
          {!file && (
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`rounded-2xl border-2 border-dashed px-5 py-14 text-center transition-all duration-200 ${
                isDragging
                  ? 'border-teal-500 bg-teal-50'
                  : 'border-slate-300 bg-slate-50 hover:border-teal-400'
              }`}
            >

              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-white text-teal-600 shadow-sm">
                <UploadCloud size={38} strokeWidth={1.6} />
              </div>

              <h3 className="mt-6 text-lg font-bold text-slate-800">
                {isDragging
                  ? 'Drop your PDF here'
                  : 'Drag and drop your notification'}
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Or browse files from your device.
              </p>

              <button
                onClick={() => inputRef.current?.click()}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-950 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-900"
              >
                <UploadCloud size={19} />
                Browse Files
              </button>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-xs text-slate-400">

                <span>PDF format only</span>

                <span>•</span>

                <span>Maximum 20 MB</span>

              </div>

            </div>
          )}

          {/* Error Message */}
          {error && (
            <div
              role="alert"
              className="mt-4 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4"
            >

              <AlertCircle
                size={20}
                className="shrink-0 text-red-600"
              />

              <p className="flex-1 text-sm text-red-700">
                {error}
              </p>

              <button
                onClick={() => setError('')}
                aria-label="Dismiss error"
                className="text-red-500"
              >
                <X size={17} />
              </button>

            </div>
          )}

          {/* Selected File */}
          {file && (
            <div className="rounded-2xl border border-teal-200 bg-teal-50 p-6">

              <div className="flex items-center gap-2 text-sm font-semibold text-teal-700">
                <CheckCircle2 size={19} />
                File selected successfully
              </div>

              <div className="mt-5 flex items-center gap-4 rounded-xl bg-white p-4 shadow-sm">

                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                  <FileText size={28} />
                </div>

                <div className="min-w-0 flex-1">

                  <h3 className="truncate text-sm font-bold text-slate-900">
                    {file.name}
                  </h3>

                  <p className="mt-2 text-xs text-slate-500">
                    PDF Document ·{' '}
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </p>

                </div>

                <button
                  onClick={removeFile}
                  aria-label="Remove notification"
                  className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                >
                  <X size={20} />
                </button>

              </div>

              <div className="mt-5 flex flex-wrap gap-3">

                <button
                  onClick={previewFile}
                  className="flex items-center gap-2 rounded-lg border border-teal-200 bg-white px-4 py-2.5 text-xs font-semibold text-teal-700 hover:bg-teal-100"
                >
                  <Eye size={17} />
                  Preview PDF
                </button>

                <button
                  onClick={() => inputRef.current?.click()}
                  className="flex items-center gap-2 rounded-lg border border-teal-200 bg-white px-4 py-2.5 text-xs font-semibold text-teal-700 hover:bg-teal-100"
                >
                  <RefreshCw size={16} />
                  Replace File
                </button>

              </div>

            </div>
          )}

          {/* Upload Guidelines */}
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">

            <Info
              size={20}
              className="mt-0.5 shrink-0 text-blue-700"
            />

            <div>

              <h3 className="text-sm font-bold text-blue-900">
                Before you continue
              </h3>

              <p className="mt-1 text-xs leading-6 text-blue-800">
                Make sure you select the complete official notification,
                including eligibility criteria, document requirements
                and application instructions.
              </p>

            </div>

          </div>

          {/* Navigation Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">

            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
            >
              <ArrowLeft size={18} />
              Back
            </button>

            <button
              onClick={() => navigate('/documents')}
              disabled={!file}
              className="flex items-center gap-2 rounded-xl bg-teal-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              Continue to Documents
              <ArrowRight size={18} />
            </button>

          </div>

        </div>

        {/* AI Analysis Information */}
        <div className="space-y-5">

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
              <Sparkles size={24} />
            </div>

            <h2 className="mt-4 text-lg font-bold text-slate-900">
              What will AI analyse?
            </h2>

            <p className="mt-2 text-xs leading-6 text-slate-500">
              Once AI verification is connected, the system will
              extract important requirements from your notification.
            </p>

            <div className="mt-6 space-y-5">

              {analysisFeatures.map((feature) => {

                const Icon = feature.icon

                return (
                  <div
                    key={feature.title}
                    className="flex items-start gap-3"
                  >

                    <div className={`shrink-0 rounded-xl p-3 ${feature.color}`}>
                      <Icon size={20} />
                    </div>

                    <div>

                      <h3 className="text-sm font-bold text-slate-800">
                        {feature.title}
                      </h3>

                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        {feature.description}
                      </p>

                    </div>

                  </div>
                )
              })}

            </div>

          </div>

          {/* Status Card */}
          <div className="rounded-2xl bg-gradient-to-br from-blue-950 to-teal-800 p-6 text-white">

            <ShieldCheck size={30} className="text-teal-300" />

            <h3 className="mt-4 text-base font-bold">
              Requirement-Based Verification
            </h3>

            <p className="mt-3 text-xs leading-6 text-blue-100">
              The planned verification system will compare your
              application documents against the requirements of
              your selected official notification.
            </p>

          </div>

        </div>

      </section>

    </div>
  )
}

export default NotificationUpload