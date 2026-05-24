"use client"

import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { useEffect, useState, useCallback, Suspense } from "react"
import { jsPDF } from "jspdf"

interface CertifiedMailInfo {
  trackingNumber: string
  expectedDelivery: string
  carrier: string
  letterId: string
}

function SuccessContent() {
  const searchParams = useSearchParams()
  const sessionId = searchParams.get("session_id")
  const [letter, setLetter] = useState("")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [certifiedMail, setCertifiedMail] = useState<CertifiedMailInfo | null>(null)
  const [certifiedLoading, setCertifiedLoading] = useState(false)
  const [certifiedError, setCertifiedError] = useState("")
  const [hasCertified, setHasCertified] = useState(false)
  const [copied, setCopied] = useState(false)

  const sendCertifiedMail = useCallback(async (letterText: string) => {
    setCertifiedLoading(true)
    try {
      const res = await fetch("/api/send-certified", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId, letterHtml: letterText }),
      })
      const data = await res.json()
      if (res.ok) {
        setCertifiedMail(data)
      } else {
        setCertifiedError(data.error || "Failed to send certified mail.")
      }
    } catch {
      setCertifiedError("Network error sending certified mail.")
    } finally {
      setCertifiedLoading(false)
    }
  }, [sessionId])

  const generateLetter = useCallback(async () => {
    if (!sessionId) {
      setError("No session found. Please try again.")
      setLoading(false)
      return
    }

    try {
      const res = await fetch("/api/generate-letter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId }),
      })
      const data = await res.json()
      if (data.letter) {
        setLetter(data.letter)
        if (data.sendCertified) {
          setHasCertified(true)
          sendCertifiedMail(data.letter)
        }
      } else {
        setError(data.error || "Failed to generate letter.")
      }
    } catch {
      setError("Network error. Please refresh the page.")
    } finally {
      setLoading(false)
    }
  }, [sessionId, sendCertifiedMail])

  useEffect(() => {
    generateLetter()
  }, [generateLetter])

  const downloadPDF = () => {
    const doc = new jsPDF()
    const margin = 25
    const pageWidth = doc.internal.pageSize.getWidth()
    const maxWidth = pageWidth - margin * 2

    doc.setFont("helvetica", "normal")
    doc.setFontSize(11)

    const lines = doc.splitTextToSize(letter, maxWidth)
    let y = margin

    for (const line of lines) {
      if (y > 270) {
        doc.addPage()
        y = margin
      }
      doc.text(line, margin, y)
      y += 6
    }

    doc.save("repair-demand-letter.pdf")
  }

  const copyText = () => {
    navigator.clipboard.writeText(letter)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="mx-auto max-w-3xl px-4">
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
            <p className="mt-4 text-gray-600">
              Generating your demand letter...
            </p>
            <p className="mt-1 text-sm text-gray-400">
              This takes about 15 seconds.
            </p>
          </div>
        ) : error ? (
          <div className="text-center py-20">
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md mx-auto">
              <p className="text-red-700">{error}</p>
              <button
                onClick={generateLetter}
                className="mt-4 bg-red-600 text-white px-6 py-2 rounded-lg text-sm hover:bg-red-700"
              >
                Try Again
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <svg
                  className="w-8 h-8 text-green-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h1 className="mt-4 text-2xl font-bold text-gray-900">
                Your Demand Letter is Ready
              </h1>
              <p className="mt-2 text-gray-500">
                Download the PDF or copy the text below.
              </p>
            </div>

            <div className="flex gap-3 justify-center mb-8">
              <button
                onClick={downloadPDF}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                Download PDF
              </button>
              <button
                onClick={copyText}
                className="bg-gray-900 text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors flex items-center gap-2"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                  />
                </svg>
                {copied ? "Copied!" : "Copy Text"}
              </button>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm">
              <pre className="whitespace-pre-wrap text-sm text-gray-800 font-sans leading-relaxed">
                {letter}
              </pre>
            </div>

            {hasCertified && (
              <div className="mt-8 bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                <h2 className="font-semibold text-gray-900 flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  USPS Certified Mail
                </h2>
                {certifiedLoading ? (
                  <div className="mt-4 flex items-center gap-3 text-sm text-gray-500">
                    <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                    Sending your letter via USPS Certified Mail...
                  </div>
                ) : certifiedError ? (
                  <div className="mt-4 bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-700">
                    {certifiedError} &mdash; You can still print and mail the letter yourself using the PDF above.
                  </div>
                ) : certifiedMail ? (
                  <div className="mt-4 space-y-3">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-gray-400 text-xs uppercase tracking-wide">Tracking Number</p>
                        <p className="mt-1 font-mono text-gray-900">{certifiedMail.trackingNumber || "Pending"}</p>
                      </div>
                      <div>
                        <p className="text-gray-400 text-xs uppercase tracking-wide">Expected Delivery</p>
                        <p className="mt-1 text-gray-900">{certifiedMail.expectedDelivery || "3-5 business days"}</p>
                      </div>
                      <div>
                        <p className="text-gray-400 text-xs uppercase tracking-wide">Carrier</p>
                        <p className="mt-1 text-gray-900">{certifiedMail.carrier}</p>
                      </div>
                      <div>
                        <p className="text-gray-400 text-xs uppercase tracking-wide">Letter ID</p>
                        <p className="mt-1 font-mono text-gray-900 text-xs">{certifiedMail.letterId}</p>
                      </div>
                    </div>
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-sm text-green-800">
                      Your letter has been submitted for printing and mailing. You&apos;ll receive a return receipt when your landlord signs for it.
                    </div>
                  </div>
                ) : null}
              </div>
            )}

            <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-800">
              <strong>Next steps:</strong>{" "}
              {hasCertified && certifiedMail
                ? "Your letter is being printed and mailed via USPS Certified Mail. Keep a copy of your tracking number for your records. If your landlord doesn't make repairs within the deadline, you may exercise your legal remedies including rent withholding, repair-and-deduct, or filing a code enforcement complaint."
                : "Print and send via certified mail for the strongest paper trail. Keep a copy for your records. If your landlord doesn't make repairs within the deadline, consider filing a code enforcement complaint or consulting a tenant rights attorney."}
            </div>

            <div className="mt-6 text-center">
              <Link
                href="/"
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                &larr; Back to RepairDemand.co
              </Link>
            </div>
          </>
        )}
      </div>
    </main>
  )
}

export default function SuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="inline-block w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <SuccessContent />
    </Suspense>
  )
}
