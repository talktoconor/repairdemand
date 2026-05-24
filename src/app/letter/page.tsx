"use client"

import { useState } from "react"
import { ArrowLeft, ArrowRight, Loader2, CheckCircle, Mail } from "lucide-react"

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
  { value: "no", label: "No, I haven't told them yet" },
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

const TIERS = [
  {
    id: "standard" as const,
    name: "Standard",
    price: 29,
    desc: "PDF download + email delivery",
    features: [
      "AI-generated demand letter",
      "Cites your state's habitability laws",
      "PDF download",
      "Email delivery",
    ],
  },
  {
    id: "certified" as const,
    name: "Certified",
    price: 49,
    desc: "PDF + USPS Certified Mail with tracking",
    badge: "Most popular",
    features: [
      "Everything in Standard",
      "USPS Certified Mail delivery to landlord",
      "Delivery tracking number",
      "Follow-up letter template (if no response in 14 days)",
      "Guide to next steps (rent withholding, repair-and-deduct, code enforcement)",
    ],
  },
]

const TOTAL_STEPS = 9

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
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [selectedTier, setSelectedTier] = useState<"standard" | "certified">("certified")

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
      case 1: return formData.issues.length > 0
      case 2: return formData.duration !== ""
      case 3: return formData.priorNotice !== ""
      case 4: return formData.state !== ""
      case 5: return formData.propertyAddress.trim() !== ""
      case 6: return formData.landlordName.trim() !== "" && formData.landlordAddress.trim() !== ""
      case 7: return formData.tenantName.trim() !== ""
      case 8: return true
      case 9: return true
      default: return false
    }
  }

  async function handleSubmit() {
    setLoading(true)
    setError("")
    try {
      const res = await fetch("/api/create-checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tier: selectedTier,
          letterData: {
            issues: formData.issues,
            duration: formData.duration,
            priorNotice: formData.priorNotice,
            state: formData.state,
            propertyAddress: formData.propertyAddress,
            landlordName: formData.landlordName,
            landlordAddress: formData.landlordAddress,
            tenantName: formData.tenantName,
          },
        }),
      })
      const data = await res.json()
      if (data.url) {
        window.location.href = data.url
      } else {
        setError(data.error || "Something went wrong. Please try again.")
      }
    } catch {
      setError("Network error. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const currentTier = TIERS.find((t) => t.id === selectedTier)!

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

        <div className="mt-8">
          <div className="flex items-center justify-between text-sm text-gray-500 mb-2">
            <span>Step {step} of {TOTAL_STEPS}</span>
            <span>{Math.round((step / TOTAL_STEPS) * 100)}%</span>
          </div>
          <div className="h-2 w-full rounded-full bg-gray-200">
            <div
              className="h-2 rounded-full bg-blue-600 transition-all duration-300"
              style={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
            />
          </div>
        </div>

        <div className="mt-10">
          {step === 1 && (
            <fieldset>
              <legend className="text-xl font-semibold text-gray-900">
                What&apos;s the problem?
              </legend>
              <p className="mt-1 text-base text-gray-500">Select all that apply.</p>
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
                      onChange={() => setFormData((prev) => ({ ...prev, duration: d }))}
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
                      onChange={() => setFormData((prev) => ({ ...prev, priorNotice: opt.value }))}
                    />
                    <span className="text-gray-800">{opt.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          {step === 4 && (
            <div>
              <label htmlFor="state" className="block text-xl font-semibold text-gray-900">
                What state is the property in?
              </label>
              <p className="mt-1 text-base text-gray-500">
                We&apos;ll cite your state&apos;s specific habitability laws.
              </p>
              <select
                id="state"
                className="mt-6 block w-full rounded-lg border-2 border-gray-200 px-4 py-3 text-base text-gray-800 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                value={formData.state}
                onChange={(e) => setFormData((prev) => ({ ...prev, state: e.target.value }))}
              >
                <option value="">Select a state</option>
                {US_STATES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          )}

          {step === 5 && (
            <div>
              <label htmlFor="propertyAddress" className="block text-xl font-semibold text-gray-900">
                What is the property address?
              </label>
              <p className="mt-1 text-base text-gray-500">The address of the rental unit with the issue.</p>
              <input
                id="propertyAddress"
                type="text"
                placeholder="123 Main St, Apt 4B, Anytown, NY 10001"
                className="mt-6 block w-full rounded-lg border-2 border-gray-200 px-4 py-3 text-base text-gray-800 placeholder:text-gray-400 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                value={formData.propertyAddress}
                onChange={(e) => setFormData((prev) => ({ ...prev, propertyAddress: e.target.value }))}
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
                  <label htmlFor="landlordName" className="block text-base font-medium text-gray-700">Name</label>
                  <input
                    id="landlordName"
                    type="text"
                    placeholder="John Smith or Acme Property Management"
                    className="mt-2 block w-full rounded-lg border-2 border-gray-200 px-4 py-3 text-base text-gray-800 placeholder:text-gray-400 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                    value={formData.landlordName}
                    onChange={(e) => setFormData((prev) => ({ ...prev, landlordName: e.target.value }))}
                  />
                </div>
                <div>
                  <label htmlFor="landlordAddress" className="block text-base font-medium text-gray-700">Mailing address</label>
                  <input
                    id="landlordAddress"
                    type="text"
                    placeholder="456 Oak Ave, Suite 200, Anytown, NY 10002"
                    className="mt-2 block w-full rounded-lg border-2 border-gray-200 px-4 py-3 text-base text-gray-800 placeholder:text-gray-400 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                    value={formData.landlordAddress}
                    onChange={(e) => setFormData((prev) => ({ ...prev, landlordAddress: e.target.value }))}
                  />
                </div>
              </div>
            </div>
          )}

          {step === 7 && (
            <div>
              <label htmlFor="tenantName" className="block text-xl font-semibold text-gray-900">
                What is your name?
              </label>
              <p className="mt-1 text-base text-gray-500">This will appear as the sender on the demand letter.</p>
              <input
                id="tenantName"
                type="text"
                placeholder="Your full legal name"
                className="mt-6 block w-full rounded-lg border-2 border-gray-200 px-4 py-3 text-base text-gray-800 placeholder:text-gray-400 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                value={formData.tenantName}
                onChange={(e) => setFormData((prev) => ({ ...prev, tenantName: e.target.value }))}
              />
            </div>
          )}

          {step === 8 && (
            <div>
              <label htmlFor="photos" className="block text-xl font-semibold text-gray-900">
                Upload photos (optional)
              </label>
              <p className="mt-1 text-base text-gray-500">
                Photos of the issue can strengthen your case. You can skip this step.
              </p>
              <input
                id="photos"
                type="file"
                accept="image/*"
                multiple
                className="mt-6 block w-full text-base text-gray-700 file:mr-4 file:rounded-lg file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:text-base file:font-semibold file:text-blue-600 hover:file:bg-blue-100"
                onChange={(e) => {
                  const files = e.target.files
                  if (files) setFormData((prev) => ({ ...prev, photos: Array.from(files) }))
                }}
              />
              {formData.photos.length > 0 && (
                <p className="mt-3 text-sm text-gray-500">
                  {formData.photos.length} file{formData.photos.length !== 1 ? "s" : ""} selected
                </p>
              )}
            </div>
          )}

          {step === 9 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Choose your plan</h2>
                <p className="mt-1 text-base text-gray-500">
                  Select how you want your demand letter delivered.
                </p>
              </div>

              <div className="space-y-3">
                {TIERS.map((tier) => (
                  <button
                    key={tier.id}
                    onClick={() => setSelectedTier(tier.id)}
                    className={`w-full border-2 rounded-xl p-5 text-left transition-all ${
                      selectedTier === tier.id
                        ? "border-blue-600 bg-blue-50 ring-1 ring-blue-600"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-bold text-lg text-gray-900">{tier.name}</p>
                          {tier.badge && (
                            <span className="text-xs font-bold bg-blue-600 text-white px-2.5 py-0.5 rounded-full uppercase">
                              {tier.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-500 mt-0.5">{tier.desc}</p>
                      </div>
                      <span className="text-2xl font-bold text-gray-900">${tier.price}</span>
                    </div>
                    <ul className="mt-4 space-y-2">
                      {tier.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-sm text-gray-700">
                          <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </button>
                ))}
              </div>

              {selectedTier === "certified" && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start gap-3">
                  <Mail className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div className="text-sm text-blue-800">
                    <p className="font-semibold">USPS Certified Mail creates the strongest paper trail</p>
                    <p className="mt-1">Your landlord must sign for the letter, proving they received your demand. This is critical evidence if you need to pursue legal remedies like rent withholding or lease termination.</p>
                  </div>
                </div>
              )}

              <div className="bg-gray-50 rounded-xl p-5 space-y-3 text-sm">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Summary</p>
                <div className="flex justify-between">
                  <span className="text-gray-500">Issues</span>
                  <span className="font-medium text-gray-900 text-right max-w-[200px]">
                    {formData.issues.slice(0, 3).join(", ")}
                    {formData.issues.length > 3 && ` +${formData.issues.length - 3} more`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">State</span>
                  <span className="font-medium text-gray-900">{formData.state}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Landlord</span>
                  <span className="font-medium text-gray-900">{formData.landlordName}</span>
                </div>
                <div className="border-t pt-3 flex justify-between font-bold text-gray-900">
                  <span>Total</span>
                  <span>${currentTier.price}.00</span>
                </div>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-sm text-red-700">
                  {error}
                </div>
              )}
            </div>
          )}
        </div>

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
              disabled={loading}
              onClick={handleSubmit}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Processing&hellip;
                </>
              ) : (
                <>
                  Pay ${currentTier.price} &amp; Generate Letter
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          )}
        </div>

        <p className="mt-6 text-xs text-gray-400 text-center">
          RepairDemand is not a law firm and does not provide legal advice.
          By proceeding you agree to our terms of service.
        </p>
      </div>
    </section>
  )
}
