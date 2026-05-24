import type { Metadata } from "next"
import { Geist } from "next/font/google"
import "./globals.css"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: {
    default: "RepairDemand — Send a Legal Repair Demand Letter to Your Landlord",
    template: "%s | RepairDemand",
  },
  description:
    "Your landlord must fix it. Generate a state-specific repair demand letter citing habitability laws. Protect your rights as a tenant.",
  keywords: [
    "tenant rights",
    "repair demand letter",
    "landlord repair",
    "habitability",
    "tenant law",
    "landlord obligation",
  ],
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.repairdemand.co"
  ),
  openGraph: {
    title: "RepairDemand — Your Landlord Must Fix It. Make It Official.",
    description:
      "Generate a state-specific repair demand letter citing habitability laws.",
    siteName: "RepairDemand",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        {process.env.PLAUSIBLE_DOMAIN && (
          <script
            defer
            data-domain={process.env.PLAUSIBLE_DOMAIN}
            src="https://plausible.io/js/script.js"
          />
        )}
      </body>
    </html>
  )
}
