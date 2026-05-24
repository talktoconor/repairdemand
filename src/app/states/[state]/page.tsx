import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { STATES, getStateBySlug } from "@/data/states"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function generateStaticParams() {
  return STATES.map((state) => ({ state: state.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ state: string }>
}): Promise<Metadata> {
  const { state } = await params
  const data = getStateBySlug(state)
  if (!data) return { title: "State Not Found" }
  return {
    title: `${data.name} Tenant Rights: Repair & Habitability Laws | RepairDemand`,
    description: `Know your tenant rights in ${data.name}. Learn about ${data.habitabilityLaw}, landlord deadlines, and available remedies.`,
  }
}

function RemedyIndicator({
  available,
  label,
}: {
  available: boolean
  label: string
}) {
  return (
    <div className="flex items-center gap-2">
      {available ? (
        <span className="text-green-600 text-lg" aria-label="Available">
          &#x2713;
        </span>
      ) : (
        <span className="text-red-500 text-lg" aria-label="Not available">
          &#x2717;
        </span>
      )}
      <span className="text-gray-700">{label}</span>
    </div>
  )
}

export default async function Page({
  params,
}: {
  params: Promise<{ state: string }>
}) {
  const { state } = await params
  const data = getStateBySlug(state)
  if (!data) notFound()

  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <article className="mx-auto max-w-3xl px-4">
        {/* Header */}
        <div className="mb-8">
          <Badge variant="default" className="mb-3">
            {data.abbreviation}
          </Badge>
          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            {`${data.name} Tenant Rights: Repair & Habitability Laws`}
          </h1>
        </div>

        {/* Key Info Card */}
        <Card className="mb-6 border-blue-200 bg-blue-50">
          <CardHeader>
            <CardTitle className="text-blue-600">Key Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div>
                <span className="text-sm font-semibold text-gray-500">
                  Statute Reference
                </span>
                <p className="text-gray-800">{data.statute}</p>
              </div>
              <div>
                <span className="text-sm font-semibold text-gray-500">
                  Landlord Response Deadline
                </span>
                <p className="text-gray-800">{data.landlordDeadline}</p>
              </div>
              <div>
                <span className="text-sm font-semibold text-gray-500">
                  Remedies Available
                </span>
                <div className="mt-1 space-y-1">
                  <RemedyIndicator
                    available={data.rentWithholding}
                    label="Rent Withholding"
                  />
                  <RemedyIndicator
                    available={data.repairAndDeduct}
                    label="Repair and Deduct"
                  />
                  <RemedyIndicator
                    available={data.leaseTermination}
                    label="Lease Termination"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          {/* Habitability Law */}
          <Card>
            <CardHeader>
              <CardTitle className="text-blue-600">Habitability Law</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700">
                <span className="font-semibold">{data.habitabilityLaw}</span>
                {" "}&#x2014;{" "}
                <span className="text-gray-500">{data.statute}</span>
              </p>
            </CardContent>
          </Card>

          {/* Tenant Remedies */}
          <Card>
            <CardHeader>
              <CardTitle className="text-blue-600">Tenant Remedies</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {data.remedies.map((remedy) => (
                  <li key={remedy} className="flex items-start gap-2">
                    <span className="mt-1 text-blue-600">&#x2022;</span>
                    <span className="text-gray-700">{remedy}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Landlord Response Deadline */}
          <Card>
            <CardHeader>
              <CardTitle className="text-blue-600">
                Landlord Response Deadline
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed">
                {data.landlordDeadline}
              </p>
            </CardContent>
          </Card>

          {/* Code Enforcement */}
          <Card>
            <CardHeader>
              <CardTitle className="text-blue-600">
                How to File a Code Enforcement Complaint
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed">
                {data.codeEnforcement}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* CTA */}
        <div className="mt-10 text-center">
          <Button asChild size="lg">
            <Link href="/letter">
              Generate a Demand Letter for {data.name}
            </Link>
          </Button>
        </div>
      </article>
    </main>
  )
}
