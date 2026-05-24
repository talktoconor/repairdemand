import type { Metadata } from "next"
import Link from "next/link"
import { CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Affordable repair demand letters starting at $29. AI-generated, state-specific habitability law citations. Certified mail delivery available.",
}

const STANDARD_FEATURES = [
  "AI-generated demand letter citing state-specific habitability laws",
  "PDF download",
  "Email delivery to your landlord",
]

const CERTIFIED_FEATURES = [
  "Everything in Standard",
  "Certified mail delivery with tracking",
  "Follow-up letter template if no response in 14 days",
  "Guide to next steps: rent withholding, repair-and-deduct, lease termination, code enforcement complaint",
]

export default function PricingPage() {
  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
            Simple, Transparent Pricing
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
            Get a professional, state-specific repair demand letter at a
            fraction of what a lawyer charges.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
          {/* Standard Tier */}
          <Card className="flex flex-col">
            <CardHeader>
              <CardTitle className="text-2xl">Standard</CardTitle>
              <p className="mt-2 text-4xl font-bold text-gray-900">
                $29
              </p>
              <p className="text-sm text-gray-500">One-time payment</p>
            </CardHeader>
            <CardContent className="flex-1">
              <ul className="space-y-3">
                {STANDARD_FEATURES.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-500" />
                    <span className="text-base text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button asChild size="lg" variant="outline" className="w-full">
                <Link href="/letter">Get Started</Link>
              </Button>
            </CardFooter>
          </Card>

          {/* Certified Tier */}
          <Card
            className={cn(
              "flex flex-col border-2 border-blue-600 shadow-lg relative"
            )}
          >
            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
              <Badge variant="accent">Most Popular</Badge>
            </div>
            <CardHeader>
              <CardTitle className="text-2xl">Certified</CardTitle>
              <p className="mt-2 text-4xl font-bold text-blue-600">
                $49
              </p>
              <p className="text-sm text-gray-500">One-time payment</p>
            </CardHeader>
            <CardContent className="flex-1">
              <ul className="space-y-3">
                {CERTIFIED_FEATURES.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-blue-600" />
                    <span className="text-base text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button asChild size="lg" className="w-full">
                <Link href="/letter">Get Started</Link>
              </Button>
            </CardFooter>
          </Card>
        </div>

        <p className="mt-12 text-center text-base text-gray-500">
          Lawyers charge $300&ndash;500 for the same service. No appointment
          needed. No hourly fees.
        </p>
      </div>
    </section>
  )
}
