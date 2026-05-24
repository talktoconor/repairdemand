import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, CheckCircle, Shield, FileText, Mail, Scale } from "lucide-react"

interface VariantData {
  title: string
  headline: string
  subheadline: string
  points: string[]
  metaDescription: string
}

const VARIANTS: Record<string, VariantData> = {
  mold: {
    title: "Mold in Your Apartment? Your Landlord Must Fix It",
    headline: "Mold in Your Apartment? Your Landlord Must Fix It.",
    subheadline:
      "Mold is a serious health hazard and a habitability violation. Send a formal demand letter that cites your state’s laws and creates a legal paper trail.",
    points: [
      "Mold exposure causes respiratory problems, allergic reactions, and chronic illness",
      "Your landlord is legally responsible for mold caused by leaks, poor ventilation, or structural issues",
      "A formal demand letter creates the legal documentation you need if repairs are not made",
      "Most landlords respond within 14 days of receiving a certified demand letter",
    ],
    metaDescription:
      "Mold in your apartment? Your landlord is legally required to fix it. Generate a state-specific demand letter citing habitability laws. Takes 5 minutes.",
  },
  "no-heat": {
    title: "No Heat? Send Your Landlord a Legal Notice",
    headline: "No Heat? Send Your Landlord a Legal Notice.",
    subheadline:
      "Lack of heat is one of the most serious habitability violations. Your landlord must provide adequate heating — and a demand letter puts them on notice.",
    points: [
      "No heat is an emergency — it puts you and your family at risk of hypothermia and illness",
      "Every state requires landlords to maintain heating systems that keep units at a safe temperature",
      "A formal demand letter establishes a timeline and creates evidence for further legal action",
      "Many states allow rent withholding or repair-and-deduct for heating failures",
    ],
    metaDescription:
      "No heat in your apartment? Your landlord must fix it immediately. Generate a legal demand letter citing your state's heating laws. Ready in minutes.",
  },
  pests: {
    title: "Pest Infestation? Demand Repairs Legally",
    headline: "Pest Infestation? Demand Repairs Legally.",
    subheadline:
      "Roaches, mice, bed bugs, and other pests are a habitability violation. Your landlord must pay for professional extermination — not you.",
    points: [
      "Pest infestations spread disease, trigger asthma, and contaminate food and surfaces",
      "Landlords are responsible for structural pest issues in rental properties",
      "Professional extermination is required — DIY treatments are insufficient and can make the problem worse",
      "A formal demand letter puts your landlord on a legal deadline to act",
    ],
    metaDescription:
      "Pest infestation in your apartment? Your landlord is legally responsible. Generate a demand letter citing your state's habitability laws. Takes 5 minutes.",
  },
  water: {
    title: "Water Leak Damage? Hold Your Landlord Accountable",
    headline: "Water Leak Damage? Hold Your Landlord Accountable.",
    subheadline:
      "Water leaks cause mold, structural damage, and electrical hazards. Your landlord must fix them promptly — and a demand letter makes it official.",
    points: [
      "Water leaks lead to mold growth, structural weakening, and electrical hazards",
      "Your landlord is responsible for maintaining plumbing, roofing, and the building envelope",
      "Documenting the damage and sending a formal notice protects your legal rights",
      "You may be entitled to rent reduction or repair-and-deduct for ongoing water damage",
    ],
    metaDescription:
      "Water leak in your apartment? Your landlord must fix it. Generate a formal demand letter citing your state's habitability laws. Ready in minutes.",
  },
  "tenant-rights": {
    title: "Know Your Rights as a Tenant",
    headline: "Know Your Rights as a Tenant.",
    subheadline:
      "Every tenant in America has a legal right to safe, habitable housing. If your landlord refuses to make repairs, you have legal options.",
    points: [
      "The implied warranty of habitability protects tenants in all 50 states",
      "Landlords must maintain safe, functional housing — including heat, plumbing, pest control, and structural integrity",
      "You cannot be evicted in retaliation for requesting repairs or reporting code violations",
      "A formal demand letter citing state law is the most effective first step to getting repairs done",
    ],
    metaDescription:
      "Know your rights as a tenant. Learn about habitability laws, landlord obligations, and how to demand repairs legally. Free information for all 50 states.",
  },
}

const STEPS = [
  {
    step: 1,
    title: "Tell Us What’s Wrong",
    description:
      "Answer a few questions about your repair issue, your state, and your landlord.",
    icon: FileText,
  },
  {
    step: 2,
    title: "We Generate Your Letter",
    description:
      "Our AI creates a formal demand letter citing your state’s specific habitability laws.",
    icon: Scale,
  },
  {
    step: 3,
    title: "Send It to Your Landlord",
    description:
      "Download the PDF, or we’ll send it via certified mail with tracking.",
    icon: Mail,
  },
]

export function generateStaticParams() {
  return Object.keys(VARIANTS).map((variant) => ({ variant }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ variant: string }>
}): Promise<Metadata> {
  const { variant } = await params
  const data = VARIANTS[variant]
  if (!data) return { title: "Not Found" }
  return {
    title: data.title,
    description: data.metaDescription,
  }
}

export default async function Page({
  params,
}: {
  params: Promise<{ variant: string }>
}) {
  const { variant } = await params
  const data = VARIANTS[variant]
  if (!data) notFound()

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-blue-50 to-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <Badge variant="accent" className="mb-6">
            Free information &mdash; no account needed
          </Badge>
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            {data.headline}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600 sm:text-xl">
            {data.subheadline}
          </p>
          <div className="mt-10">
            <Button asChild size="xl" className="w-full sm:w-auto">
              <Link href="/letter">
                Generate Your Demand Letter
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
          <p className="mt-4 text-sm text-gray-500">
            Takes about 5 minutes. $29 for a state-specific letter.
          </p>
        </div>
      </section>

      {/* Key Points */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            What You Need to Know
          </h2>
          <ul className="mt-8 space-y-5">
            {data.points.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <CheckCircle className="mt-0.5 h-6 w-6 flex-shrink-0 text-green-500" />
                <span className="text-gray-700 text-lg">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gray-50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold text-gray-900">
            How It Works
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-gray-600">
            Get a professional demand letter in three simple steps.
          </p>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {STEPS.map((step) => (
              <div key={step.step} className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-100">
                  <step.icon className="h-7 w-7 text-blue-600" />
                </div>
                <div className="mt-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-amber-500 text-sm font-bold text-white">
                  {step.step}
                </div>
                <h3 className="mt-3 text-lg font-semibold text-gray-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="bg-blue-600 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="text-center">
              <Shield className="mx-auto h-10 w-10 text-blue-200" />
              <p className="mt-4 text-lg font-semibold text-white">
                Legal Right in All 50 States
              </p>
              <p className="mt-2 text-sm text-blue-100">
                Tenants in all 50 states have a legal right to habitable housing
                under the implied warranty of habitability.
              </p>
            </div>
            <div className="text-center">
              <FileText className="mx-auto h-10 w-10 text-blue-200" />
              <p className="mt-4 text-lg font-semibold text-white">
                State-Specific Legal Citations
              </p>
              <p className="mt-2 text-sm text-blue-100">
                Every letter cites the exact statutes and case law for your state,
                giving your demand legal weight.
              </p>
            </div>
            <div className="text-center">
              <Mail className="mx-auto h-10 w-10 text-blue-200" />
              <p className="mt-4 text-lg font-semibold text-white">
                Certified Mail Option
              </p>
              <p className="mt-2 text-sm text-blue-100">
                Send via certified mail with tracking so you have proof your
                landlord received the notice.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Comparison */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900">
            Lawyers Charge $300&ndash;500. We Charge $29.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Get a professional, state-specific demand letter at a fraction of the
            cost. No appointment needed.
          </p>
          <div className="mt-10 flex justify-center gap-6 flex-col sm:flex-row items-center">
            <Card className="w-full max-w-xs opacity-60">
              <CardContent className="p-6 text-center">
                <p className="text-sm text-gray-500">Typical Lawyer</p>
                <p className="mt-2 text-4xl font-bold text-gray-400 line-through">
                  $400
                </p>
                <p className="mt-1 text-sm text-gray-400">
                  Plus scheduling, consultations, wait times
                </p>
              </CardContent>
            </Card>
            <Card className="w-full max-w-xs border-2 border-blue-600 shadow-lg">
              <CardContent className="p-6 text-center">
                <Badge className="mb-2">Best Value</Badge>
                <p className="text-sm text-gray-500">RepairDemand</p>
                <p className="mt-2 text-4xl font-bold text-blue-600">$29</p>
                <p className="mt-1 text-sm text-gray-600">
                  State-specific letter, ready in minutes
                </p>
                <Button asChild className="mt-4 w-full">
                  <Link href="/letter">Get Started</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-gray-50 py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900">
            Don&apos;t Wait. Make It Official.
          </h2>
          <p className="mt-4 text-gray-600">
            A formal demand letter citing state law is the first step to getting
            repairs done. Create yours in minutes.
          </p>
          <div className="mt-8">
            <Button asChild size="xl">
              <Link href="/letter">
                Generate Your Letter
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
          <div className="mt-6 flex items-center justify-center gap-6 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <CheckCircle className="h-4 w-4 text-green-500" />
              State-specific laws
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle className="h-4 w-4 text-green-500" />
              Ready in minutes
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle className="h-4 w-4 text-green-500" />
              Certified mail option
            </span>
          </div>
        </div>
      </section>
    </>
  )
}
