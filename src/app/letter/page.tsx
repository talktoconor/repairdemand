"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react"

const ISSUES = [
  "Mold/mildew",
  "No heat",
  "No hot water",
  "No running water",
  "Pest infestation",
  "Water leak/flooding",
  "Broken appliances",
  "Electrical issues",
  "Plumbing issues",
  "Broken windows/doors",
  "Broken locks/security",
  "Roof leak",
  "Structural damage",
  "Lead paint",
  "Asbestos",
  "No smoke detectors",
  "Elevator broken",
  "Trash/debris in common areas",
  "Other",
]

const DURATIONS = [
  "Less than a week",
  "1-2 weeks",
  "2-4 weeks",
  "1-3 months",
  "3+ months",
]

const PRIOR_NOTICE_OPTIONS = [
  { value: "yes_verbal", label: "Yes, verbally" },
  { value: "yes_written", label: "Yes, in writing (text, email, or letter)" },
  { value: "no", label: "No, I haven’t told them yet" },
]

const US_STATES = [
  "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado",
  "Connecticut", "Delaware", "District of Columbia", "Florida", "Georgia",
  "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky",
  "Louisiana", "Maine", "Maryland", "Massachusetts", "Michigan", "Minnesota",
  "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire",
  "New Jersey", "New Mexico", "New York", "North Carolina", "North Dakota",
  "Ohio", "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island",
  "South Carolina", "South Dakota", "Tennessee", "Texas", "Utah", "Vermont",
  "Virginia", "Washington", "West Virginia", "Wisconsin", "Wyoming",
]

const TOTAL_STEPS = 8

interface FormData {
  issues: string[]
  duration: string
  priorNotice: string
  state: string
  propertyAddress: string
  landlordName: string
  landlordAddress: string
  tenantName: string
  photos: File[]
}

export default function LetterPage() {
  const [step, setStep] = useState(1)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const [formData, setFormData] = useState<FormData>({
    issues: [],
    duration: "",
    priorNotice: "",
    state: "",
    propertyAddress: "",
    landlordName: "",
    landlordAddress: "",
    tenantName: "",
    photos: [],
  })

  function toggleIssue(issue: string) {
    setFormData((prev) => ({
      ...prev,
      issues: prev.issues.includes(issue)
        ? prev.issues.filter((i) => i !== issue)
        : [...prev.issues, issue],
    }))
  }

  function canAdvance(): boolean {
    switch (step) {
      case 1:
        return formData.issues.length > 0
      case 2:
        return formData.duration !== ""
      case 3:
        return formData.priorNotice !== ""
      case 4:
        return formData.state !== ""
      case 5:
        return formData.propertyAddress.trim() !== ""
      case 6:
        return (
          formData.landlordName.trim() !== "" &&
          formData.landlordAddress.trim() !== ""
        )
      case 7:
        return formData.tenantName.trim() !== ""
      case 8:
        return true
      default:
        return false
    }
  }

  async function handleSubmit() {
    setSubmitting(true)
    try {
      const body = new FormData()
      body.append("issues", JSON.stringify(formData.issues))
      body.append("duration", formData.duration)
      body.append("priorNotice", formData.priorNotice)
      body.append("state", formData.state)
      body.append("propertyAddress", formData.propertyAddress)
      body.append("landlordName", formData.landlordName)
      body.append("landlordAddress", formData.landlordAddress)
      body.append("tenantName", formData.tenantName)
      for (const photo of formData.photos) {
        body.append("photos", photo)
      }
      await fetch("/api/generate-letter", { method: "POST", body })
      setSubmitted(true)
    } catch {
      // allow retry
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-xl px-4 text-center">
          <h1 className="text-3xl font-bold text-gray-900">
            Your letter is being generated&hellip;
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            We&apos;re drafting a demand letter citing{" "}
            <strong>{formData.state}</strong> habitability laws for your
            specific situation.
          </p>
          <div className="mt-10">
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-8 py-3 text-base font-semibold text-white shadow-sm hover:bg-blue-700 transition-colors"
            >
              Proceed to Checkout
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-12 lg:py-20">
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <h1 className="text-3xl font-bold text-gray-900 text-center">
          Generate Your Demand Letter
        </h1>
        <p className="mt-2 text-center text-gray-600">
          Answer a few questions and we&apos;ll create a letter citing your
          state&apos;s habitability laws.
        </p>

        {/* Progress bar */}
        <div className="mt-8">
          <div className="flex items-center justify-between text-sm text-gray-500 mb-2">
            <span>
              Step {step} of {TOTAL_STEPS}
            </span>
            <span>{Math.round((step / TOTAL_STEPS) * 100)}%</span>
          </div>
          <div className="h-2 w-full rounded-full bg-gray-200">
            <div
              className="h-2 rounded-full bg-blue-600 transition-all duration-300"
              style={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
            />
          </div>
        </div>

        {/* Steps */}
        <div className="mt-10">
          {step === 1 && (
            <fieldset>
              <legend className="text-xl font-semibold text-gray-900">
                What&apos;s the problem?
              </legend>
              <p className="mt-1 text-base text-gray-500">
                Select all that apply.
              </p>
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {ISSUES.map((issue) => (
                  <label
                    key={issue}
                    className={`flex cursor-pointer items-center gap-3 rounded-lg border-2 p-3 text-base transition-colors ${
                      formData.issues.includes(issue)
                        ? "border-blue-600 bg-blue-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <input
                      type="checkbox"
                      className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      checked={formData.issues.includes(issue)}
                      onChange={() => toggleIssue(issue)}
                    />
                    <span className="text-gray-800">{issue}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          {step === 2 && (
            <fieldset>
              <legend className="text-xl font-semibold text-gray-900">
                How long has this been going on?
              </legend>
              <div className="mt-6 space-y-3">
                {DURATIONS.map((d) => (
                  <label
                    key={d}
                    className={`flex cursor-pointer items-center gap-3 rounded-lg border-2 p-4 text-base transition-colors ${
                      formData.duration === d
                        ? "border-blue-600 bg-blue-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="duration"
                      className="h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-500"
                      checked={formData.duration === d}
                      onChange={() =>
                        setFormData((prev) => ({ ...prev, duration: d }))
                      }
                    />
                    <span className="text-gray-800">{d}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          {step === 3 && (
            <fieldset>
              <legend className="text-xl font-semibold text-gray-900">
                Have you already told your landlord?
              </legend>
              <div className="mt-6 space-y-3">
                {PRIOR_NOTICE_OPTIONS.map((opt) => (
                  <label
                    key={opt.value}
                    className={`flex cursor-pointer items-center gap-3 rounded-lg border-2 p-4 text-base transition-colors ${
                      formData.priorNotice === opt.value
                        ? "border-blue-600 bg-blue-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="priorNotice"
                      className="h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-500"
                      checked={formData.priorNotice === opt.value}
                      onChange={() =>
                        setFormData((prev) => ({
                          ...prev,
                          priorNotice: opt.value,
                        }))
                      }
                    />
                    <span className="text-gray-800">{opt.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          {step === 4 && (
            <div>
              <label
                htmlFor="state"
                className="block text-xl font-semibold text-gray-900"
              >
                What state is the property in?
              </label>
              <p className="mt-1 text-base text-gray-500">
                We&apos;ll cite your state&apos;s specific habitability laws.
              </p>
              <select
                id="state"
                className="mt-6 block w-full rounded-lg border-2 border-gray-200 px-4 py-3 text-base text-gray-800 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                value={formData.state}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, state: e.target.value }))
                }
              >
                <option value="">Select a state</option>
                {US_STATES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          )}

          {step === 5 && (
            <div>
              <label
                htmlFor="propertyAddress"
                className="block text-xl font-semibold text-gray-900"
              >
                What is the property address?
              </label>
              <p className="mt-1 text-base text-gray-500">
                The address of the rental unit with the issue.
              </p>
              <input
                id="propertyAddress"
                type="text"
                placeholder="123 Main St, Apt 4B, Anytown, NY 10001"
                className="mt-6 block w-full rounded-lg border-2 border-gray-200 px-4 py-3 text-base text-gray-800 placeholder:text-gray-400 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                value={formData.propertyAddress}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    propertyAddress: e.target.value,
                  }))
                }
              />
            </div>
          )}

          {step === 6 && (
            <div>
              <p className="text-xl font-semibold text-gray-900">
                Who is your landlord or management company?
              </p>
              <div className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="landlordName"
                    className="block text-base font-medium text-gray-700"
                  >
                    Name
                  </label>
                  <input
                    id="landlordName"
                    type="text"
                    placeholder="John Smith or Acme Property Management"
                    className="mt-2 block w-full rounded-lg border-2 border-gray-200 px-4 py-3 text-base text-gray-800 placeholder:text-gray-400 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                    value={formData.landlordName}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        landlordName: e.target.value,
                      }))
                    }
                  />
                </div>
                <div>
                  <label
                    htmlFor="landlordAddress"
                    className="block text-base font-medium text-gray-700"
                  >
                    Mailing address
                  </label>
                  <input
                    id="landlordAddress"
                    type="text"
                    placeholder="456 Oak Ave, Suite 200, Anytown, NY 10002"
                    className="mt-2 block w-full rounded-lg border-2 border-gray-200 px-4 py-3 text-base text-gray-800 placeholder:text-gray-400 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                    value={formData.landlordAddress}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        landlordAddress: e.target.value,
                      }))
                    }
                  />
                </div>
              </div>
            </div>
          )}

          {step === 7 && (
            <div>
              <label
                htmlFor="tenantName"
                className="block text-xl font-semibold text-gray-900"
              >
                What is your name?
              </label>
              <p className="mt-1 text-base text-gray-500">
                This will appear as the sender on the demand letter.
              </p>
              <input
                id="tenantName"
                type="text"
                placeholder="Your full legal name"
                className="mt-6 block w-full rounded-lg border-2 border-gray-200 px-4 py-3 text-base text-gray-800 placeholder:text-gray-400 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                value={formData.tenantName}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    tenantName: e.target.value,
                  }))
                }
              />
            </div>
          )}

          {step === 8 && (
            <div>
              <label
                htmlFor="photos"
                className="block text-xl font-semibold text-gray-900"
              >
                Upload photos (optional)
              </label>
              <p className="mt-1 text-base text-gray-500">
                Photos of the issue can strengthen your case. You can skip this
                step.
              </p>
              <input
                id="photos"
                type="file"
                accept="image/*"
                multiple
                className="mt-6 block w-full text-base text-gray-700 file:mr-4 file:rounded-lg file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:text-base file:font-semibold file:text-blue-600 hover:file:bg-blue-100"
                onChange={(e) => {
                  const files = e.target.files
                  if (files) {
                    setFormData((prev) => ({
                      ...prev,
                      photos: Array.from(files),
                    }))
                  }
                }}
              />
              {formData.photos.length > 0 && (
                <p className="mt-3 text-sm text-gray-500">
                  {formData.photos.length} file
                  {formData.photos.length !== 1 ? "s" : ""} selected
                </p>
              )}
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="mt-10 flex items-center justify-between">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => s - 1)}
              className="inline-flex items-center gap-2 rounded-lg px-5 py-3 text-base font-semibold text-gray-700 hover:bg-gray-100 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>
          ) : (
            <div />
          )}

          {step < TOTAL_STEPS ? (
            <button
              type="button"
              disabled={!canAdvance()}
              onClick={() => setStep((s) => s + 1)}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              disabled={submitting}
              onClick={handleSubmit}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Generating&hellip;
                </>
              ) : (
                <>
                  Generate Letter
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
