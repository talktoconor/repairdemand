import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { ISSUES, getIssueBySlug } from "@/data/issues"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function generateStaticParams() {
  return ISSUES.map((issue) => ({ issue: issue.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ issue: string }>
}): Promise<Metadata> {
  const { issue } = await params
  const data = getIssueBySlug(issue)
  if (!data) return { title: "Issue Not Found" }
  return {
    title: `${data.name} - Tenant Rights & Repair Guide | RepairDemand`,
    description: data.description,
  }
}

export default async function Page({
  params,
}: {
  params: Promise<{ issue: string }>
}) {
  const { issue } = await params
  const data = getIssueBySlug(issue)
  if (!data) notFound()

  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <article className="mx-auto max-w-3xl px-4">
        {/* Header */}
        <div className="mb-8 text-center">
          <span className="text-5xl" role="img" aria-label={data.name}>
            {data.icon}
          </span>
          <h1 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl">
            {data.name}
          </h1>
          <p className="mt-4 text-lg text-gray-600">{data.description}</p>
        </div>

        <div className="space-y-6">
          {/* Health & Safety Risks */}
          <Card>
            <CardHeader>
              <CardTitle className="text-blue-600">
                Health &amp; Safety Risks
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {data.healthRisks.map((risk) => (
                  <li key={risk} className="flex items-start gap-2">
                    <span className="mt-1 text-red-500">&#x2022;</span>
                    <span className="text-gray-700">{risk}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Landlord's Legal Obligation */}
          <Card>
            <CardHeader>
              <CardTitle className="text-blue-600">
                Your Landlord&apos;s Legal Obligation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed">
                {data.landlordObligation}
              </p>
            </CardContent>
          </Card>

          {/* How to Document */}
          <Card>
            <CardHeader>
              <CardTitle className="text-blue-600">
                How to Document This Issue
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {data.howToDocument.map((step) => (
                  <li key={step} className="flex items-start gap-2">
                    <span className="mt-1 text-blue-600">&#x2022;</span>
                    <span className="text-gray-700">{step}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* What to Do */}
          <Card>
            <CardHeader>
              <CardTitle className="text-blue-600">
                What to Do If Your Landlord Ignores It
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="space-y-2">
                {data.whatToDo.map((step, i) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-600">
                      {i + 1}
                    </span>
                    <span className="text-gray-700">{step}</span>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>
        </div>

        {/* CTA */}
        <div className="mt-10 text-center">
          <Button asChild size="lg">
            <Link href="/letter">
              Send a Demand Letter About {data.name}
            </Link>
          </Button>
        </div>
      </article>
    </main>
  )
}
