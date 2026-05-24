import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Shield,
  FileText,
  Mail,
  CheckCircle,
  ArrowRight,
  Scale,
  Clock,
  AlertTriangle,
} from "lucide-react"

const ISSUES = [
  { name: "Mold", icon: "🦠", href: "/issues/mold" },
  { name: "No Heat", icon: "🥶", href: "/issues/no-heat" },
  { name: "Pest Infestation", icon: "🐛", href: "/issues/pest-infestation" },
  { name: "Water Leak", icon: "💧", href: "/issues/water-leak" },
  { name: "Broken Appliances", icon: "🔧", href: "/issues/broken-appliances" },
  { name: "No Hot Water", icon: "🚿", href: "/issues/no-hot-water" },
  { name: "Electrical Problems", icon: "⚡", href: "/issues/electrical-problems" },
  { name: "Roof Damage", icon: "🏠", href: "/issues/roof-leak" },
  { name: "Security Issues", icon: "🔒", href: "/issues/broken-locks" },
]

const STEPS = [
  {
    step: 1,
    title: "Tell Us What's Wrong",
    description:
      "Answer a few simple questions about your repair issue, your state, and your landlord.",
    icon: FileText,
  },
  {
    step: 2,
    title: "We Generate Your Letter",
    description:
      "Our AI creates a formal demand letter citing your state's specific habitability laws.",
    icon: Scale,
  },
  {
    step: 3,
    title: "Send It to Your Landlord",
    description:
      "Download the PDF, or we'll send it via certified mail with tracking for you.",
    icon: Mail,
  },
]

export default function HomePage() {
  return (
    <>
      <section className="bg-gradient-to-b from-blue-50 to-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <Badge variant="accent" className="mb-6">
            Trusted by tenants in all 50 states
          </Badge>
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Landlord Won&apos;t Fix
            <br />
            Your Apartment?
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600 sm:text-xl">
            Send a formal legal demand letter citing your state&apos;s habitability
            laws. Create a paper trail. Get repairs done.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="xl" className="w-full sm:w-auto">
              <Link href="/letter">
                Get Started — $29
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="xl" className="w-full sm:w-auto">
              <Link href="/rights">Learn Your Rights</Link>
            </Button>
          </div>
          <p className="mt-4 text-sm text-gray-500">
            No account needed. Takes about 5 minutes.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold text-gray-900">
            What&apos;s Wrong With Your Apartment?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-gray-600">
            These are the most common habitability violations. Your landlord is
            legally required to fix them.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-3">
            {ISSUES.map((issue) => (
              <Link key={issue.name} href={issue.href}>
                <Card className="hover:shadow-md hover:border-blue-200 transition-all cursor-pointer h-full">
                  <CardContent className="flex flex-col items-center justify-center p-6 text-center">
                    <span className="text-3xl mb-2">{issue.icon}</span>
                    <span className="font-semibold text-gray-900">
                      {issue.name}
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-blue-600 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="text-center">
              <Shield className="mx-auto h-10 w-10 text-blue-200" />
              <p className="mt-4 text-lg font-semibold text-white">
                Legal Right to Habitable Housing
              </p>
              <p className="mt-2 text-sm text-blue-100">
                Tenants in all 50 states have a legal right to safe, habitable
                housing under the implied warranty of habitability.
              </p>
            </div>
            <div className="text-center">
              <FileText className="mx-auto h-10 w-10 text-blue-200" />
              <p className="mt-4 text-lg font-semibold text-white">
                Formal Paper Trail
              </p>
              <p className="mt-2 text-sm text-blue-100">
                A formal demand letter creates a legal paper trail that can be
                used as evidence in court if needed.
              </p>
            </div>
            <div className="text-center">
              <Clock className="mx-auto h-10 w-10 text-blue-200" />
              <p className="mt-4 text-lg font-semibold text-white">
                Most Respond Within 14 Days
              </p>
              <p className="mt-2 text-sm text-blue-100">
                Most landlords respond within 14 days of receiving a certified
                demand letter citing specific legal obligations.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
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

      <section className="bg-gray-50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900">
            Lawyers Charge $300–500. We Charge $29–49.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Get a professional, state-specific demand letter at a fraction of the
            cost. No appointment needed. No hourly fees.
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

      <section className="bg-amber-50 border-y border-amber-200 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-4">
            <AlertTriangle className="h-6 w-6 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-amber-900">
                In Immediate Danger?
              </h3>
              <p className="mt-1 text-sm text-amber-800">
                If you are in immediate danger from a housing condition (gas leak,
                fire hazard, structural collapse), contact your local fire
                department or 911 immediately. Then contact code enforcement.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900">
            Your Landlord Must Fix It. Make It Official.
          </h2>
          <p className="mt-4 text-gray-600">
            Don&apos;t wait for your landlord to do the right thing. A formal demand
            letter citing state law is the first step to getting repairs done.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="xl">
              <Link href="/letter">
                Generate Your Letter
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="ghost" size="lg">
              <Link href="/pricing">View Pricing</Link>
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
