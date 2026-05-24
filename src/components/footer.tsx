import Link from "next/link"
import { Wrench } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t bg-gray-50 mt-auto">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
                <Wrench className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold text-gray-900">
                Repair<span className="text-blue-600">Demand</span>
              </span>
            </Link>
            <p className="text-sm text-gray-500">
              Helping tenants enforce their right to habitable housing.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Resources</h3>
            <ul className="space-y-2">
              <li><Link href="/rights" className="text-sm text-gray-500 hover:text-gray-700">Tenant Rights Guide</Link></li>
              <li><Link href="/blog" className="text-sm text-gray-500 hover:text-gray-700">Blog</Link></li>
              <li><Link href="/report" className="text-sm text-gray-500 hover:text-gray-700">Report a Violation</Link></li>
              <li><Link href="/pricing" className="text-sm text-gray-500 hover:text-gray-700">Pricing</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Common Issues</h3>
            <ul className="space-y-2">
              <li><Link href="/issues/mold" className="text-sm text-gray-500 hover:text-gray-700">Mold</Link></li>
              <li><Link href="/issues/no-heat" className="text-sm text-gray-500 hover:text-gray-700">No Heat</Link></li>
              <li><Link href="/issues/bed-bugs" className="text-sm text-gray-500 hover:text-gray-700">Bed Bugs</Link></li>
              <li><Link href="/issues/water-leak" className="text-sm text-gray-500 hover:text-gray-700">Water Leak</Link></li>
              <li><Link href="/issues/pest-infestation" className="text-sm text-gray-500 hover:text-gray-700">Pest Infestation</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Popular States</h3>
            <ul className="space-y-2">
              <li><Link href="/states/california" className="text-sm text-gray-500 hover:text-gray-700">California</Link></li>
              <li><Link href="/states/new-york" className="text-sm text-gray-500 hover:text-gray-700">New York</Link></li>
              <li><Link href="/states/texas" className="text-sm text-gray-500 hover:text-gray-700">Texas</Link></li>
              <li><Link href="/states/florida" className="text-sm text-gray-500 hover:text-gray-700">Florida</Link></li>
              <li><Link href="/states/illinois" className="text-sm text-gray-500 hover:text-gray-700">Illinois</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t pt-8">
          <div className="text-xs text-gray-400 space-y-2">
            <p>RepairDemand is not a law firm and does not provide legal advice. If you are in immediate danger from a housing condition, contact your local fire department or code enforcement.</p>
            <p>Rent withholding rules vary by state — research your specific state&apos;s requirements. Consider contacting your local legal aid organization for free legal help.</p>
            <p>&copy; {new Date().getFullYear()} RepairDemand. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
