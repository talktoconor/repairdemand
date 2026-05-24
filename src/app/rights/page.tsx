import Link from "next/link"
import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "Tenant Rights Guide",
  description:
    "A comprehensive, plain-language guide to tenant rights, the implied warranty of habitability, and what to do when your landlord won't make repairs.",
}

export default function RightsPage() {
  return (
    <div className="bg-gray-50 py-12">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
          Tenant Rights Guide
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          A plain-language guide to your rights as a renter. No legal jargon
          &mdash; just clear steps you can take to get repairs done.
        </p>

        <div className="mt-10 space-y-8">
          {/* Implied Warranty of Habitability */}
          <Card>
            <CardHeader>
              <CardTitle className="text-blue-600">
                What is the Implied Warranty of Habitability?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                In almost every state, the law says your landlord must keep your
                apartment safe and livable. This legal promise is called the
                &ldquo;implied warranty of habitability.&rdquo; It exists whether
                or not your lease mentions it &mdash; your landlord cannot make
                you waive it.
              </p>
              <p>
                If something in your apartment makes it unsafe or unhealthy
                &mdash; like mold, no heat, a pest infestation, or broken
                plumbing &mdash; your landlord is legally required to fix it.
                If they refuse, you have legal options.
              </p>
            </CardContent>
          </Card>

          {/* What Must Your Landlord Maintain */}
          <Card>
            <CardHeader>
              <CardTitle className="text-blue-600">
                What Must Your Landlord Maintain?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-gray-700 leading-relaxed">
              <p>
                While specifics vary by state, your landlord is generally required
                to maintain:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Structural safety</strong> &mdash; walls, floors,
                  ceilings, roof, and foundation must be sound and weather-tight
                </li>
                <li>
                  <strong>Plumbing</strong> &mdash; working toilets, sinks,
                  shower/tub, and hot and cold running water
                </li>
                <li>
                  <strong>Heating</strong> &mdash; a working heating system that
                  can maintain safe temperatures
                </li>
                <li>
                  <strong>Electrical systems</strong> &mdash; safe wiring,
                  working outlets, and common-area lighting
                </li>
                <li>
                  <strong>Smoke and carbon monoxide detectors</strong> &mdash;
                  installed and functioning
                </li>
                <li>
                  <strong>Pest control</strong> &mdash; addressing infestations
                  of roaches, bed bugs, mice, and rats
                </li>
                <li>
                  <strong>Security</strong> &mdash; functioning locks on doors
                  and windows
                </li>
                <li>
                  <strong>Sanitation</strong> &mdash; proper trash removal and a
                  working sewage system
                </li>
                <li>
                  <strong>Appliances</strong> &mdash; if the landlord provided
                  appliances (refrigerator, stove, etc.), they must keep them
                  working
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* How to Document Repair Issues */}
          <Card>
            <CardHeader>
              <CardTitle className="text-blue-600">
                How to Document Repair Issues
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-gray-700 leading-relaxed">
              <p>
                Documentation is your most important tool. If you ever need to go
                to court or file a complaint, your evidence will make or break
                your case.
              </p>
              <ol className="list-decimal pl-6 space-y-2">
                <li>
                  <strong>Take photos and videos</strong> of every problem.
                  Include something for scale and make sure the date is visible
                  or logged.
                </li>
                <li>
                  <strong>Put every request in writing.</strong> Use email or
                  text so you have a time-stamped record. If you speak to your
                  landlord in person or by phone, follow up with a written
                  summary.
                </li>
                <li>
                  <strong>Keep a log</strong> of dates: when you first noticed
                  the problem, when you reported it, and any responses you
                  received.
                </li>
                <li>
                  <strong>Save receipts</strong> for any expenses caused by the
                  problem &mdash; hotel stays, medical visits, space heaters,
                  pest treatments, etc.
                </li>
                <li>
                  <strong>Back everything up</strong> in at least two places
                  &mdash; your phone and a cloud service like Google Drive or
                  email.
                </li>
              </ol>
            </CardContent>
          </Card>

          {/* Retaliation */}
          <Card>
            <CardHeader>
              <CardTitle className="text-blue-600">
                What to Do If Your Landlord Retaliates
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                It is <strong>illegal</strong> in nearly every state for your
                landlord to punish you for requesting repairs, filing a code
                enforcement complaint, or exercising your tenant rights.
                Retaliation includes raising your rent, trying to evict you,
                cutting off services, or harassing you.
              </p>
              <p>
                Many states have a legal presumption that if your landlord takes
                negative action within 6 to 12 months of a repair complaint, it
                is retaliation &mdash; and your landlord must prove otherwise.
              </p>
              <p>
                If your landlord retaliates, document everything and contact your
                local legal aid organization. Retaliation is a strong defense
                against eviction and may entitle you to damages.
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
            <CardContent className="space-y-3 text-gray-700 leading-relaxed">
              <p>
                Code enforcement agencies inspect rental properties and can order
                your landlord to make repairs. Here is how to file a complaint:
              </p>
              <ol className="list-decimal pl-6 space-y-2">
                <li>
                  <strong>Find your local agency.</strong> Search for your
                  city&apos;s code enforcement, building department, or health
                  department. Many accept complaints online.
                </li>
                <li>
                  <strong>Describe each problem</strong> clearly &mdash; what is
                  wrong, where it is, and how long it has been going on.
                </li>
                <li>
                  <strong>Include your landlord&apos;s information</strong> and
                  mention that you already notified them in writing.
                </li>
                <li>
                  <strong>Submit and keep a copy</strong> of your complaint for
                  your records.
                </li>
                <li>
                  <strong>Be present for the inspection</strong> if possible, so
                  you can point out all the issues to the inspector.
                </li>
                <li>
                  <strong>Follow up</strong> if your landlord does not make
                  repairs by the deadline set by the inspector.
                </li>
              </ol>
            </CardContent>
          </Card>

          {/* Rent Withholding */}
          <Card>
            <CardHeader>
              <CardTitle className="text-blue-600">
                When You Can Withhold Rent
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Many states allow you to stop paying rent &mdash; or pay into a
                court escrow account &mdash; until your landlord makes necessary
                repairs. This is called &ldquo;rent withholding.&rdquo;
              </p>
              <p>
                Before withholding rent, you generally must: notify your landlord
                in writing, give them the time required by your state&apos;s law
                to make repairs (usually 14&ndash;30 days), and the problem must
                be a serious habitability issue &mdash; not a minor or cosmetic
                complaint.
              </p>
              <p className="rounded-lg bg-amber-50 border border-amber-200 p-4 text-amber-900">
                <strong>Important:</strong> Rent withholding rules vary
                significantly by state. Some states do not allow it at all. Some
                require you to pay rent into a court escrow account. Withholding
                rent without following the correct procedure could lead to
                eviction proceedings. Check your state&apos;s specific law or
                contact legal aid before withholding rent.
              </p>
            </CardContent>
          </Card>

          {/* Repair and Deduct */}
          <Card>
            <CardHeader>
              <CardTitle className="text-blue-600">
                When You Can Repair and Deduct
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                In many states, if your landlord refuses to fix a habitability
                problem after written notice, you can hire a professional to make
                the repair yourself and deduct the cost from your next
                rent payment.
              </p>
              <p>
                Most states cap the amount you can deduct &mdash; commonly one
                month&apos;s rent or a specific dollar amount. You must keep all
                receipts and documentation. This remedy is typically available
                only for issues the landlord is legally required to fix, not for
                upgrades or cosmetic improvements.
              </p>
            </CardContent>
          </Card>

          {/* Break Your Lease */}
          <Card>
            <CardHeader>
              <CardTitle className="text-blue-600">
                When You Can Break Your Lease
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                If your apartment has serious habitability problems that your
                landlord refuses to fix, many states allow you to terminate your
                lease without penalty. The problems must be severe enough that
                the apartment is not fit for living &mdash; no heat in winter, no
                running water, dangerous mold, or major structural damage.
              </p>
              <p>
                To protect yourself: document everything, send written notice to
                your landlord citing the specific problems and the law, send
                the notice by certified mail, and keep copies. You are entitled
                to a return of your security deposit when you terminate for
                habitability reasons.
              </p>
            </CardContent>
          </Card>

          {/* Free Legal Aid */}
          <Card>
            <CardHeader>
              <CardTitle className="text-blue-600">
                How to Find Free Legal Aid
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-gray-700 leading-relaxed">
              <p>
                If your situation is serious or you are unsure how to proceed,
                free legal help is available in every state:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Legal Aid Society / Legal Services</strong> &mdash;
                  every state has federally funded legal aid organizations that
                  provide free help to low-income tenants. Search
                  &ldquo;legal aid&rdquo; plus your state or city name.
                </li>
                <li>
                  <strong>Tenant rights organizations</strong> &mdash; many
                  cities have nonprofit tenant rights groups that offer free
                  advice and advocacy.
                </li>
                <li>
                  <strong>Law school clinics</strong> &mdash; many law schools
                  run free legal clinics that handle housing cases.
                </li>
                <li>
                  <strong>Bar association referral services</strong> &mdash;
                  your state or local bar association can connect you with
                  attorneys who handle tenant rights cases, often with free
                  initial consultations.
                </li>
                <li>
                  <strong>211</strong> &mdash; call 211 for local referrals to
                  housing assistance, legal aid, and emergency resources.
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* CTA */}
        <div className="mt-12 rounded-xl border bg-blue-50 border-blue-200 p-8 text-center">
          <h2 className="text-xl font-bold text-gray-900">
            Ready to Take Action?
          </h2>
          <p className="mt-2 text-gray-600">
            Generate a formal demand letter citing your state&apos;s specific
            habitability laws. It takes about 5 minutes and creates a legal paper
            trail.
          </p>
          <Button asChild size="lg" className="mt-4">
            <Link href="/letter">Generate Your Demand Letter</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
