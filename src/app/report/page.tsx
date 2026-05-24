"use client"

import { useState } from "react"
import Link from "next/link"
import { STATES } from "@/data/states"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function ReportPage() {
  const [search, setSearch] = useState("")

  const filtered = STATES.filter(
    (state) =>
      state.name.toLowerCase().includes(search.toLowerCase()) ||
      state.abbreviation.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="bg-gray-50 py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
          Report a Housing Code Violation
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          If your landlord refuses to make repairs, you can file a code
          enforcement complaint with your local government. An inspector will
          visit your apartment and can order your landlord to fix the
          problems &mdash; with fines if they do not comply.
        </p>

        <div className="mt-6 space-y-4 text-gray-700">
          <h2 className="text-xl font-semibold text-gray-900">
            How to file a complaint
          </h2>
          <ol className="list-decimal pl-6 space-y-2">
            <li>
              <strong>Find your local code enforcement agency</strong> &mdash;
              select your state below to see your options.
            </li>
            <li>
              <strong>Document the problems</strong> &mdash; take photos, note
              dates, and gather any written communications with your landlord.
            </li>
            <li>
              <strong>Submit your complaint</strong> &mdash; most agencies
              accept complaints online, by phone, or in person.
            </li>
            <li>
              <strong>Be present for the inspection</strong> &mdash; point out
              all issues to the inspector.
            </li>
            <li>
              <strong>Follow up</strong> &mdash; if repairs are not made by the
              deadline, contact the agency again.
            </li>
          </ol>
        </div>

        <div className="mt-10">
          <label htmlFor="state-search" className="sr-only">
            Search states
          </label>
          <input
            id="state-search"
            type="text"
            placeholder="Search by state name or abbreviation..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder-gray-400 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {filtered.map((state) => (
            <Link key={state.slug} href={`/states/${state.slug}`}>
              <Card className="hover:shadow-md hover:border-blue-200 transition-all cursor-pointer h-full">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{state.name}</CardTitle>
                    <Badge variant="secondary">{state.abbreviation}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-500">Code Enforcement</p>
                  <p className="text-sm text-gray-700">
                    {state.codeEnforcement}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-8 text-center text-gray-500">
            No states found matching &ldquo;{search}&rdquo;. Try a different
            search term.
          </p>
        )}
      </div>
    </div>
  )
}
