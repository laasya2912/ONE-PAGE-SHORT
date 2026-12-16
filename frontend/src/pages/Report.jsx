import { useNavigate } from 'react-router-dom'
import { jsPDF } from 'jspdf'
import { autoTable } from 'jspdf-autotable'

import {
  FileText,
  Download,
  CheckCircle2,
  ArrowLeft,
  LayoutDashboard,
  Printer,
  ShieldCheck,
  CalendarDays,
  Files,
  Clock,
  Sparkles,
  AlertTriangle,
  BookOpen,
  Info,
  ClipboardList,
} from 'lucide-react'

const documentTypes = [
  'Educational Certificate',
  'Caste Certificate',
  'Income Certificate',
  'Identity Proof',
  'Photograph',
  'Signature',
]

function Report({ documents, notificationFile }) {
  const navigate = useNavigate()

  const uploadedCount = documentTypes.filter(
    (type) => documents[type]
  ).length

  const notUploadedCount =
    documentTypes.length - uploadedCount

  const canDownload =
    Boolean(notificationFile) && uploadedCount > 0

  const reportDate = new Date().toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  const steps = [
    'Notification',
    'Documents',
    'Verification',
    'Report',
  ]

  // Generate PDF report
  const downloadReport = () => {
    if (!canDownload) return

    const doc = new jsPDF()

    const pageWidth = doc.internal.pageSize.getWidth()

    // Report Header
    doc.setFillColor(11, 23, 48)
    doc.rect(0, 0, pageWidth, 45, 'F')

    doc.setTextColor(255, 255, 255)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(23)
    doc.text('ONE PAGE SHORT', 15, 17)

    doc.setFont('helvetica', 'normal')
    doc.setFontSize(10)
    doc.text(
      'AI-Powered Application Deficiency Detection System',
      15,
      26
    )

    doc.setFontSize(12)
    doc.text('Application Document Checklist', 15, 36)

    // Report Information
    doc.setTextColor(15, 23, 42)
    doc.setFontSize(11)

    doc.text(`Generated on: ${reportDate}`, 15, 57)

    doc.setTextColor(100, 116, 139)
    doc.setFontSize(10)

    const notificationLines = doc.splitTextToSize(
      `Notification: ${notificationFile?.name || 'Not uploaded'}`,
      pageWidth - 30
    )

    doc.text(notificationLines, 15, 65)

    const summaryY = 65 + notificationLines.length * 5 + 8

    // Summary Table
    autoTable(doc, {
      startY: summaryY,

      head: [
        [
          'Documents Uploaded',
          'Not Uploaded',
          'AI Analysis',
        ],
      ],

      body: [
        [
          String(uploadedCount),
          String(notUploadedCount),
          'Pending',
        ],
      ],

      theme: 'grid',

      headStyles: {
        fillColor: [13, 148, 136],
        textColor: [255, 255, 255],
      },

      styles: {
        fontSize: 10,
        cellPadding: 5,
      },
    })

    // Document Details
    let nextY = doc.lastAutoTable.finalY + 12

    doc.setTextColor(15, 23, 42)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(13)

    doc.text('Document Details', 15, nextY)

    autoTable(doc, {
      startY: nextY + 5,

      head: [
        ['Document Type', 'File Name', 'Status'],
      ],

      body: documentTypes.map((type) => [
        type,
        documents[type]?.name || '-',
        documents[type] ? 'Uploaded' : 'Not Uploaded',
      ]),

      theme: 'striped',

      headStyles: {
        fillColor: [11, 23, 48],
        textColor: [255, 255, 255],
      },

      styles: {
        fontSize: 9,
        cellPadding: 4,
        overflow: 'linebreak',
      },

      columnStyles: {
        0: { cellWidth: 55 },
        1: { cellWidth: 80 },
        2: { cellWidth: 45 },
      },

      didParseCell: (data) => {
        if (
          data.section === 'body' &&
          data.column.index === 2
        ) {
          data.cell.styles.textColor =
            data.cell.raw === 'Uploaded'
              ? [13, 148, 136]
              : [100, 116, 139]
        }
      },
    })

    // Verification Status and Disclaimer
    nextY = doc.lastAutoTable.finalY + 12

    if (nextY > 225) {
      doc.addPage()
      nextY = 20
    }

    doc.setFont('helvetica', 'bold')
    doc.setFontSize(12)
    doc.setTextColor(15, 23, 42)

    doc.text('AI Verification Status', 15, nextY)

    doc.setFont('helvetica', 'normal')
    doc.setFontSize(10)
    doc.setTextColor(100, 116, 139)

    const statusLines = doc.splitTextToSize(
      'AI verification has not yet been performed. Eligibility, document contents, authenticity, information consistency and notification requirements remain unverified.',
      pageWidth - 30
    )

    doc.text(statusLines, 15, nextY + 7)

    nextY += 7 + statusLines.length * 5 + 10

    doc.setFont('helvetica', 'bold')
    doc.setTextColor(180, 83, 9)
    doc.text('Important Disclaimer', 15, nextY)

    doc.setFont('helvetica', 'normal')

    const disclaimer = doc.splitTextToSize(
      'This report reflects file selection status only. Not every document category is mandatory. Actual requirements depend on the official notification and applicant eligibility. This report does not guarantee application acceptance.',
      pageWidth - 30
    )

    doc.text(disclaimer, 15, nextY + 7)

    // Page Footer
    const pageCount = doc.getNumberOfPages()

    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i)

      const pageHeight =
        doc.internal.pageSize.getHeight()

      doc.setDrawColor(226, 232, 240)

      doc.line(
        15,
        pageHeight - 18,
        pageWidth - 15,
        pageHeight - 18
      )

      doc.setFontSize(8)
      doc.setTextColor(100, 116, 139)

      doc.text(
        'ONE PAGE SHORT | Frontend Checklist',
        15,
        pageHeight - 10
      )

      doc.text(
        `Page ${i} of ${pageCount}`,
        pageWidth - 15,
        pageHeight - 10,
        { align: 'right' }
      )
    }

    doc.save('ONE_PAGE_SHORT_Application_Report.pdf')
  }

  // Print only the report content
  const printReport = () => {
    if (!canDownload) return

    window.print()
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8">

      {/* Print Styles */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }

          #printable-report,
          #printable-report * {
            visibility: visible;
          }

          #printable-report {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            margin: 0;
            padding: 15px;
            box-shadow: none;
          }

          .no-print {
            display: none !important;
          }

          .report-section {
            break-inside: avoid;
          }

          * {
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
          }
        }
      `}</style>

      {/* Page Header */}
      <section className="no-print flex flex-wrap items-center justify-between gap-5">

        <div>

          <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-4 py-2 text-xs font-bold text-teal-700">
            <ClipboardList size={16} />
            STEP 04 — REPORT
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
            Application Report
          </h1>

          <p className="mt-3 text-sm text-slate-500">
            Review and download your application document summary.
          </p>

        </div>

        <div className="flex flex-wrap gap-3">

          <button
            onClick={printReport}
            disabled={!canDownload}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Printer size={18} />
            Print
          </button>

          <button
            onClick={downloadReport}
            disabled={!canDownload}
            className="flex items-center gap-2 rounded-xl bg-blue-950 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-900 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            <Download size={18} />
            Download PDF
          </button>

        </div>

      </section>

      {/* Progress Tracker */}
      <section className="no-print rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

        <div className="grid grid-cols-4 gap-2">

          {steps.map((step, index) => {

            const completed =
              (index === 0 && Boolean(notificationFile)) ||
              (index === 1 && uploadedCount > 0)

            return (
              <div key={step} className="relative text-center">

                {index < steps.length - 1 && (
                  <div className="absolute left-[60%] top-5 h-0.5 w-[80%] bg-slate-200" />
                )}

                <div
                  className={`relative z-10 mx-auto flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold ${
                    index === 3
                      ? 'bg-teal-600 text-white shadow-md'
                      : completed
                      ? 'bg-teal-100 text-teal-700'
                      : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  {completed ? (
                    <CheckCircle2 size={21} />
                  ) : (
                    index + 1
                  )}
                </div>

                <p
                  className={`mt-3 text-xs font-semibold ${
                    index === 3 || completed
                      ? 'text-teal-700'
                      : 'text-slate-400'
                  }`}
                >
                  {step}
                </p>

              </div>
            )
          })}

        </div>

      </section>

      {/* Incomplete Report Warning */}
      {!canDownload && (
        <section className="no-print flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-5">

          <AlertTriangle
            size={22}
            className="shrink-0 text-amber-600"
          />

          <div>

            <h3 className="text-sm font-bold text-amber-900">
              Application information incomplete
            </h3>

            <p className="mt-2 text-xs leading-6 text-amber-800">
              Select an official notification and at least one
              application document to download your checklist report.
            </p>

            <button
              onClick={() =>
                navigate(
                  notificationFile
                    ? '/documents'
                    : '/notification'
                )
              }
              className="mt-3 text-sm font-semibold text-amber-900 underline"
            >
              Complete application details
            </button>

          </div>

        </section>
      )}

      {/* Printable Report */}
      <div
        id="printable-report"
        className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
      >

        {/* Report Branding */}
        <section className="report-section relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-teal-800 p-8 text-white">

          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/10" />

          <div className="relative flex flex-wrap items-center justify-between gap-6">

            <div>

              <div className="flex items-center gap-3">

                <div className="rounded-xl bg-white/10 p-3 text-teal-300">
                  <ShieldCheck size={30} />
                </div>

                <div>

                  <h2 className="text-xl font-extrabold">
                    ONE PAGE
                    <span className="text-teal-300"> SHORT</span>
                  </h2>

                  <p className="mt-1 text-xs text-blue-200">
                    AI-Powered Application Verification
                  </p>

                </div>

              </div>

              <h3 className="mt-7 text-2xl font-bold">
                Application Document Checklist
              </h3>

              <p className="mt-2 text-sm text-blue-100">
                Application review summary and verification status
              </p>

            </div>

            <div className="rounded-xl border border-white/20 bg-white/10 p-4">

              <div className="flex items-center gap-2 text-xs text-blue-200">
                <CalendarDays size={16} />
                Generated on
              </div>

              <p className="mt-2 text-sm font-bold">
                {reportDate}
              </p>

            </div>

          </div>

        </section>

        <div className="space-y-8 p-6 lg:p-8">

          {/* Notification Details */}
          <section className="report-section">

            <h2 className="text-lg font-bold text-slate-900">
              Application Information
            </h2>

            <div className="mt-4 flex items-center gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5">

              <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                <FileText size={25} />
              </div>

              <div className="min-w-0">

                <p className="text-xs text-slate-500">
                  Official Notification
                </p>

                <h3 className="mt-1 break-all text-sm font-bold text-slate-800">
                  {notificationFile?.name || 'Not Uploaded'}
                </h3>

              </div>

            </div>

          </section>

          {/* Report Summary */}
          <section className="report-section">

            <h2 className="text-lg font-bold text-slate-900">
              Report Summary
            </h2>

            <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

              {[
                {
                  title: 'Documents Uploaded',
                  value: uploadedCount,
                  icon: Files,
                  color: 'bg-teal-50 text-teal-700',
                },
                {
                  title: 'Not Uploaded',
                  value: notUploadedCount,
                  icon: FileText,
                  color: 'bg-slate-100 text-slate-600',
                },
                {
                  title: 'Notification',
                  value: notificationFile
                    ? 'Uploaded'
                    : 'Not Uploaded',
                  icon: ClipboardList,
                  color: 'bg-blue-50 text-blue-700',
                },
                {
                  title: 'AI Analysis',
                  value: 'Pending',
                  icon: Clock,
                  color: 'bg-violet-50 text-violet-700',
                },
              ].map((item) => {

                const Icon = item.icon

                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-200 p-5"
                  >

                    <div className={`inline-flex rounded-xl p-3 ${item.color}`}>
                      <Icon size={22} />
                    </div>

                    <p className="mt-4 text-xs font-semibold text-slate-500">
                      {item.title}
                    </p>

                    <h3 className="mt-2 text-xl font-bold text-slate-900">
                      {item.value}
                    </h3>

                  </div>
                )
              })}

            </div>

          </section>

          {/* Document Details Table */}
          <section className="report-section">

            <h2 className="text-lg font-bold text-slate-900">
              Document Details
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Overview of the files selected for your application.
            </p>

            <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200">

              <table className="w-full text-left text-sm">

                <thead className="bg-blue-950 text-white">

                  <tr>
                    <th className="px-5 py-4 font-semibold">
                      S.No
                    </th>

                    <th className="px-5 py-4 font-semibold">
                      Document Type
                    </th>

                    <th className="px-5 py-4 font-semibold">
                      File Name
                    </th>

                    <th className="px-5 py-4 font-semibold">
                      Status
                    </th>
                  </tr>

                </thead>

                <tbody>

                  {documentTypes.map((type, index) => {

                    const uploaded = Boolean(documents[type])

                    return (
                      <tr
                        key={type}
                        className="border-b border-slate-100 last:border-0 even:bg-slate-50"
                      >

                        <td className="px-5 py-5 text-slate-500">
                          {index + 1}
                        </td>

                        <td className="px-5 py-5 font-semibold text-slate-800">
                          {type}
                        </td>

                        <td className="max-w-xs break-all px-5 py-5 text-xs text-slate-500">
                          {documents[type]?.name || '—'}
                        </td>

                        <td className="px-5 py-5">

                          <span
                            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold ${
                              uploaded
                                ? 'bg-teal-50 text-teal-700'
                                : 'bg-slate-100 text-slate-500'
                            }`}
                          >
                            {uploaded && (
                              <CheckCircle2 size={14} />
                            )}

                            {uploaded
                              ? 'Uploaded'
                              : 'Not Uploaded'}
                          </span>

                        </td>

                      </tr>
                    )
                  })}

                </tbody>

              </table>

            </div>

            <div className="mt-4 flex items-start gap-3 rounded-xl bg-blue-50 p-4">

              <Info
                size={19}
                className="shrink-0 text-blue-700"
              />

              <p className="text-xs leading-6 text-blue-800">
                Not every listed document is mandatory.
                Requirements depend on the official notification
                and applicant eligibility.
              </p>

            </div>

          </section>

          {/* AI Findings */}
          <section className="report-section rounded-2xl border border-slate-200 p-6">

            <div className="flex items-center gap-3">

              <div className="rounded-xl bg-violet-50 p-3 text-violet-700">
                <Sparkles size={23} />
              </div>

              <div>

                <h2 className="text-lg font-bold text-slate-900">
                  AI Verification Findings
                </h2>

                <p className="mt-1 text-xs text-slate-500">
                  Deficiencies and eligibility analysis
                </p>

              </div>

            </div>

            <div className="mt-5 rounded-xl bg-slate-50 p-6 text-center">

              <Clock
                size={30}
                className="mx-auto text-slate-400"
              />

              <h3 className="mt-3 text-sm font-bold text-slate-700">
                Verification Pending
              </h3>

              <p className="mt-2 text-xs leading-6 text-slate-500">
                AI-generated findings will appear here after
                verification is performed.
              </p>

            </div>

          </section>

          {/* Recommendations */}
          <section className="report-section rounded-2xl border border-slate-200 p-6">

            <div className="flex items-center gap-3">

              <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
                <Sparkles size={23} />
              </div>

              <h2 className="text-lg font-bold text-slate-900">
                Recommendations
              </h2>

            </div>

            <div className="mt-5 space-y-3">

              {[
                'Review the complete official notification.',
                'Ensure all applicable documents are provided.',
                'Check that personal information is consistent across documents.',
                'Confirm photograph and signature specifications.',
                'Review application deadlines before submission.',
              ].map((recommendation, index) => (

                <div
                  key={recommendation}
                  className="flex items-start gap-3 rounded-xl bg-slate-50 p-4"
                >

                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal-100 text-xs font-bold text-teal-700">
                    {index + 1}
                  </span>

                  <p className="pt-1 text-sm text-slate-600">
                    {recommendation}
                  </p>

                </div>

              ))}

            </div>

            <p className="mt-4 text-xs text-slate-400">
              General recommendations only. Personalized AI
              recommendations have not yet been generated.
            </p>

          </section>

          {/* Source References */}
          <section className="report-section rounded-2xl border border-slate-200 p-6">

            <div className="flex items-center gap-3">

              <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                <BookOpen size={23} />
              </div>

              <h2 className="text-lg font-bold text-slate-900">
                Source References
              </h2>

            </div>

            <p className="mt-5 rounded-xl bg-slate-50 p-5 text-sm leading-6 text-slate-500">
              Notification clauses, page numbers and supporting
              evidence will appear after AI analysis.
            </p>

          </section>

          {/* Disclaimer */}
          <section className="report-section flex items-start gap-4 rounded-xl border border-amber-200 bg-amber-50 p-5">

            <AlertTriangle
              size={23}
              className="shrink-0 text-amber-600"
            />

            <div>

              <h3 className="text-sm font-bold text-amber-900">
                Important Disclaimer
              </h3>

              <p className="mt-2 text-xs leading-6 text-amber-800">
                This report reflects file selection status only.
                It does not confirm document authenticity,
                eligibility, correctness or application acceptance.
                Always cross-check the official notification
                before final submission.
              </p>

            </div>

          </section>

          {/* Report Footer */}
          <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-400">

            <p>Generated by ONE PAGE SHORT</p>

            <p>Application Document Checklist</p>

          </footer>

        </div>

      </div>

      {/* Navigation */}
      <section className="no-print flex flex-wrap items-center justify-between gap-4">

        <button
          onClick={() => navigate('/verification')}
          className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-100"
        >
          <ArrowLeft size={18} />
          Back to Verification
        </button>

        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 rounded-xl bg-blue-950 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-900"
        >
          <LayoutDashboard size={18} />
          Back to Dashboard
        </button>

      </section>

    </div>
  )
}

export default Report