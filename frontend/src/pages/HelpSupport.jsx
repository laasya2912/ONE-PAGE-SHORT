import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import {
  CircleHelp,
  Search,
  ChevronDown,
  FileText,
  UploadCloud,
  ScanSearch,
  Download,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  MessageCircle,
  AlertCircle,
  ShieldCheck,
  CheckCircle2,
  Image,
  Files,
} from 'lucide-react'

const faqs = [
  {
    category: 'Getting Started',
    question: 'What is ONE PAGE SHORT?',
    answer:
      'ONE PAGE SHORT is an AI-powered application review system designed to help applicants identify missing documents, eligibility issues and potential application errors before final submission.',
  },
  {
    category: 'Getting Started',
    question: 'How do I start a new application?',
    answer:
      'Open the Dashboard and select New Application. Upload the official notification, add your applicable documents and proceed to the verification page.',
  },
  {
    category: 'Document Upload',
    question: 'Which file formats are supported?',
    answer:
      'Certificates and identity documents support PDF, JPG, JPEG and PNG. Photographs and signatures support JPG, JPEG and PNG. Official notifications must be uploaded as PDF files.',
  },
  {
    category: 'Document Upload',
    question: 'What is the maximum file size?',
    answer:
      'The current upload limit is 20 MB for official notifications and 10 MB for each supporting document. Always check the official application requirements for actual submission limits.',
  },
  {
    category: 'Document Upload',
    question: 'Do I need to upload all six documents?',
    answer:
      'No. Upload only the documents applicable to your application. Requirements depend on the official notification and your eligibility category.',
  },
  {
    category: 'Document Upload',
    question: 'Can I replace an uploaded document?',
    answer:
      'Yes. Open the Document Upload page and select Replace on the relevant document card. You can also preview or remove previously selected files.',
  },
  {
    category: 'AI Verification',
    question: 'What does AI verification check?',
    answer:
      'The verification system is designed to review document requirements, eligibility conditions, information consistency, and photograph and signature specifications.',
  },
  {
    category: 'AI Verification',
    question: 'What does Verification Pending mean?',
    answer:
      'It means automated verification has not yet been performed. Uploaded documents should not be considered verified until actual findings are available.',
  },
  {
    category: 'AI Verification',
    question: 'Does verification guarantee application acceptance?',
    answer:
      'No. Verification provides advisory findings. Final acceptance depends on the recruiting organization or institution and its official requirements.',
  },
  {
    category: 'Reports',
    question: 'How can I download my application report?',
    answer:
      'Navigate to the Report page after selecting an official notification and at least one supporting document. Click Download PDF to save your preliminary report.',
  },
  {
    category: 'Reports',
    question: 'Can I print my application report?',
    answer:
      'Yes. Select Print on the Report page and choose your preferred printer or Save as PDF from the browser print dialog.',
  },
  {
    category: 'Account',
    question: 'Where can I manage my notification preferences?',
    answer:
      'Open Settings from the sidebar. You can select and save your preferred notification options on your current device. Automated notification delivery is not currently active.',
  },
  {
    category: 'Account',
    question: 'Will my uploaded documents remain after refreshing?',
    answer:
      'Currently, uploaded documents are held temporarily during your session. Refreshing the page or logging out may clear your selected files.',
  },
]

const categories = [
  'All',
  'Getting Started',
  'Document Upload',
  'AI Verification',
  'Reports',
  'Account',
]

const workflow = [
  {
    number: '01',
    title: 'Upload Notification',
    description: 'Select the official application notification PDF.',
    icon: FileText,
    path: '/notification',
    color: 'bg-blue-50 text-blue-700',
  },
  {
    number: '02',
    title: 'Upload Documents',
    description: 'Add applicable certificates and supporting documents.',
    icon: UploadCloud,
    path: '/documents',
    color: 'bg-violet-50 text-violet-700',
  },
  {
    number: '03',
    title: 'Review Verification',
    description: 'Review document status and verification findings.',
    icon: ScanSearch,
    path: '/verification',
    color: 'bg-amber-50 text-amber-700',
  },
  {
    number: '04',
    title: 'Download Report',
    description: 'Review and download your application summary.',
    icon: Download,
    path: '/reports',
    color: 'bg-teal-50 text-teal-700',
  },
]

const troubleshooting = [
  {
    title: 'File is not uploading',
    description:
      'Check whether the file format is supported, the file is not empty and its size is within the upload limit.',
  },
  {
    title: 'Document preview is not opening',
    description:
      'Check your browser popup settings and ensure the selected file can be opened normally.',
  },
  {
    title: 'Download PDF button is disabled',
    description:
      'Upload an official notification and at least one supporting document before downloading the preliminary report.',
  },
  {
    title: 'Uploaded documents have disappeared',
    description:
      'Documents are currently stored for the active session only. Upload them again if the page was refreshed or the session ended.',
  },
]

function HelpSupport() {
  const navigate = useNavigate()

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [openFaq, setOpenFaq] = useState(null)

  const filteredFaqs = faqs.filter((faq) => {
    const query = search.trim().toLowerCase()

    const matchesCategory =
      category === 'All' || faq.category === category

    const matchesSearch =
      faq.question.toLowerCase().includes(query) ||
      faq.answer.toLowerCase().includes(query) ||
      faq.category.toLowerCase().includes(query)

    return matchesCategory && matchesSearch
  })

  return (
    <div className="mx-auto max-w-7xl space-y-8">

      {/* Page Header */}
      <section>

        <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-4 py-2 text-xs font-bold text-teal-700">
          <CircleHelp size={16} />
          SUPPORT CENTER
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
          Help & Support
        </h1>

        <p className="mt-3 text-sm leading-6 text-slate-500">
          Find answers, explore application guides and
          resolve common issues.
        </p>

      </section>

      {/* Help Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-950 via-blue-900 to-teal-800 p-8 text-white shadow-lg">

        <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/10" />

        <div className="relative">

          <div className="inline-flex rounded-2xl bg-white/10 p-4 text-teal-200">
            <MessageCircle size={30} />
          </div>

          <h2 className="mt-5 text-3xl font-bold">
            How can we help you?
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100">
            Everything you need to know about preparing,
            reviewing and managing your application.
          </p>

          <div className="mt-6 flex max-w-xl items-center gap-3 rounded-xl bg-white px-4 py-4 shadow-lg">

            <Search
              size={21}
              className="shrink-0 text-slate-400"
            />

            <input
              type="search"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value)
                setCategory('All')
                setOpenFaq(null)
              }}
              placeholder="Search questions or topics..."
              aria-label="Search frequently asked questions"
              className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
            />

          </div>

        </div>

      </section>

      {/* Getting Started */}
      <section>

        <div className="mb-5 flex items-center gap-3">

          <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
            <BookOpen size={23} />
          </div>

          <div>

            <h2 className="text-lg font-bold text-slate-900">
              Getting Started
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Follow these four simple steps.
            </p>

          </div>

        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

          {workflow.map((step) => {

            const Icon = step.icon

            return (
              <button
                key={step.number}
                onClick={() => navigate(step.path)}
                className="group rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:border-teal-300 hover:shadow-md"
              >

                <div className="flex items-center justify-between">

                  <div className={`rounded-xl p-3 ${step.color}`}>
                    <Icon size={24} />
                  </div>

                  <span className="text-2xl font-bold text-slate-200">
                    {step.number}
                  </span>

                </div>

                <h3 className="mt-5 text-sm font-bold text-slate-900">
                  {step.title}
                </h3>

                <p className="mt-2 text-xs leading-6 text-slate-500">
                  {step.description}
                </p>

                <div className="mt-5 flex items-center gap-2 text-xs font-semibold text-teal-700">
                  Open Page
                  <ArrowRight size={15} />
                </div>

              </button>
            )
          })}

        </div>

      </section>

      {/* Frequently Asked Questions */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:p-8">

        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
            <CircleHelp size={24} />
          </div>

          <div>

            <h2 className="text-lg font-bold text-slate-900">
              Frequently Asked Questions
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Answers to common application questions.
            </p>

          </div>

        </div>

        {/* Category Filters */}
        <div className="mt-6 flex flex-wrap gap-2">

          {categories.map((item) => (

            <button
              key={item}
              onClick={() => {
                setCategory(item)
                setOpenFaq(null)
              }}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
                category === item
                  ? 'bg-teal-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-teal-50 hover:text-teal-700'
              }`}
            >
              {item}
            </button>

          ))}

        </div>

        <p className="mt-5 text-xs text-slate-400">
          {filteredFaqs.length} questions found
        </p>

        {/* FAQ Accordion */}
        <div className="mt-4 space-y-3">

          {filteredFaqs.map((faq) => {

            const isOpen = openFaq === faq.question

            return (
              <div
                key={faq.question}
                className={`overflow-hidden rounded-xl border transition ${
                  isOpen
                    ? 'border-teal-200 bg-teal-50/40'
                    : 'border-slate-200 bg-white'
                }`}
              >

                <button
                  onClick={() =>
                    setOpenFaq(
                      isOpen ? null : faq.question
                    )
                  }
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left"
                >

                  <span className="text-sm font-semibold text-slate-800">
                    {faq.question}
                  </span>

                  <ChevronDown
                    size={19}
                    className={`shrink-0 text-slate-400 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />

                </button>

                {isOpen && (

                  <div className="border-t border-teal-100 px-5 pb-5 pt-4">

                    <p className="text-sm leading-7 text-slate-600">
                      {faq.answer}
                    </p>

                  </div>

                )}

              </div>
            )
          })}

          {filteredFaqs.length === 0 && (

            <div className="rounded-xl bg-slate-50 p-10 text-center">

              <Search
                size={32}
                className="mx-auto text-slate-400"
              />

              <h3 className="mt-4 text-sm font-bold text-slate-700">
                No matching questions
              </h3>

              <p className="mt-2 text-xs text-slate-500">
                Try a different keyword or category.
              </p>

              <button
                onClick={() => {
                  setSearch('')
                  setCategory('All')
                  setOpenFaq(null)
                }}
                className="mt-4 text-sm font-semibold text-teal-700"
              >
                Clear Filters
              </button>

            </div>

          )}

        </div>

      </section>

      {/* Supported File Formats */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:p-8">

        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-violet-50 p-3 text-violet-700">
            <Files size={23} />
          </div>

          <div>

            <h2 className="text-lg font-bold text-slate-900">
              Supported File Formats
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Current document upload specifications.
            </p>

          </div>

        </div>

        <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200">

          <table className="w-full text-left text-sm">

            <thead className="bg-blue-950 text-white">

              <tr>
                <th className="px-5 py-4">Document</th>
                <th className="px-5 py-4">Formats</th>
                <th className="px-5 py-4">Upload Limit</th>
              </tr>

            </thead>

            <tbody>

              {[
                {
                  name: 'Official Notification',
                  formats: 'PDF',
                  size: '20 MB',
                  icon: FileText,
                },
                {
                  name: 'Certificates & Identity Proof',
                  formats: 'PDF, JPG, JPEG, PNG',
                  size: '10 MB',
                  icon: Files,
                },
                {
                  name: 'Photograph',
                  formats: 'JPG, JPEG, PNG',
                  size: '10 MB',
                  icon: Image,
                },
                {
                  name: 'Signature',
                  formats: 'JPG, JPEG, PNG',
                  size: '10 MB',
                  icon: Image,
                },
              ].map((item) => {

                const Icon = item.icon

                return (
                  <tr
                    key={item.name}
                    className="border-b border-slate-100 last:border-0 even:bg-slate-50"
                  >

                    <td className="px-5 py-4">

                      <div className="flex items-center gap-3">

                        <Icon
                          size={18}
                          className="shrink-0 text-teal-600"
                        />

                        <span className="text-xs font-semibold text-slate-700">
                          {item.name}
                        </span>

                      </div>

                    </td>

                    <td className="px-5 py-4 text-xs text-slate-600">
                      {item.formats}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-xs font-semibold text-slate-700">
                      {item.size}
                    </td>

                  </tr>
                )
              })}

            </tbody>

          </table>

        </div>

        <p className="mt-4 text-xs leading-6 text-slate-500">
          These are system upload limits. Actual application
          specifications may differ according to the official notification.
        </p>

      </section>

      {/* Troubleshooting */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:p-8">

        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-amber-50 p-3 text-amber-700">
            <AlertCircle size={24} />
          </div>

          <div>

            <h2 className="text-lg font-bold text-slate-900">
              Troubleshooting
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Solutions to common technical issues.
            </p>

          </div>

        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">

          {troubleshooting.map((item) => (

            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-slate-50 p-5"
            >

              <div className="flex items-start gap-3">

                <CheckCircle2
                  size={19}
                  className="mt-0.5 shrink-0 text-teal-600"
                />

                <div>

                  <h3 className="text-sm font-bold text-slate-800">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-slate-500">
                    {item.description}
                  </p>

                </div>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* Important Information */}
      <section className="flex items-start gap-4 rounded-2xl border border-blue-100 bg-blue-50 p-6">

        <ShieldCheck
          size={26}
          className="shrink-0 text-blue-700"
        />

        <div>

          <h2 className="text-sm font-bold text-blue-900">
            Application Responsibility
          </h2>

          <p className="mt-2 text-xs leading-6 text-blue-800">
            ONE PAGE SHORT assists with application preparation
            and review. Always refer to the official notification
            for final eligibility conditions, document requirements
            and submission deadlines.
          </p>

        </div>

      </section>

      {/* Navigation */}
      <section>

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

export default HelpSupport