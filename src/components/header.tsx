import Link from "next/link"
import { Wrench } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="border-b bg-white sticky top-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600">
              <Wrench className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">
              Repair<span className="text-blue-600">Demand</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link href="/rights" className="text-sm font-medium text-gray-600 hover:text-gray-900">
              Tenant Rights
            </Link>
            <Link href="/issues/mold" className="text-sm font-medium text-gray-600 hover:text-gray-900">
              Issue Guides
            </Link>
            <Link href="/states/california" className="text-sm font-medium text-gray-600 hover:text-gray-900">
              State Laws
            </Link>
            <Link href="/blog" className="text-sm font-medium text-gray-600 hover:text-gray-900">
              Blog
            </Link>
            <Link href="/pricing" className="text-sm font-medium text-gray-600 hover:text-gray-900">
              Pricing
            </Link>
          </nav>

          <Button asChild>
            <Link href="/letter">Get Your Letter</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
