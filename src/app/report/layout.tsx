import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Report a Housing Code Violation",
  description:
    "Find your local code enforcement agency and learn how to file a housing code violation complaint against your landlord.",
}

export default function ReportLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
