import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  CheckCircle,
  Shield,
  FileText,
  Scale,
  AlertTriangle,
  MapPin,
} from "lucide-react"

interface RepairPage {
  slug: string
  issue: string
  location: string
  state: string
  title: string
  description: string
  issueSlug: string
}

const REPAIR_PAGES: RepairPage[] = [
  // Mold × states
  {
    slug: "mold-california",
    issue: "Mold",
    location: "California",
    state: "california",
    title: "Mold in Your California Apartment",
    description:
      "California tenants are protected by Civil Code 1941-1942.5 which requires landlords to maintain habitable conditions. Mold caused by leaks, poor ventilation, or structural issues is the landlord's responsibility. California law allows tenants to use repair-and-deduct or rent withholding for mold that poses a health hazard.",
    issueSlug: "mold",
  },
  {
    slug: "mold-new-york",
    issue: "Mold",
    location: "New York",
    state: "new-york",
    title: "Mold in Your New York Apartment",
    description:
      "New York's warranty of habitability under Real Property Law 235-b requires landlords to keep rental units free of conditions that endanger tenant health. NYC Local Law 55 specifically addresses mold, requiring landlords to remediate indoor mold conditions. Landlords who fail to act can face penalties from the Department of Housing Preservation and Development.",
    issueSlug: "mold",
  },
  {
    slug: "mold-texas",
    issue: "Mold",
    location: "Texas",
    state: "texas",
    title: "Mold in Your Texas Apartment",
    description:
      "Texas Property Code Chapter 92 requires landlords to make diligent efforts to repair conditions that affect the health and safety of tenants, including mold. Texas tenants must provide written notice and give the landlord reasonable time to repair. If the landlord fails to act, tenants may pursue repair-and-deduct or lease termination.",
    issueSlug: "mold",
  },
  // No Heat × states
  {
    slug: "no-heat-new-york",
    issue: "No Heat",
    location: "New York",
    state: "new-york",
    title: "No Heat in Your New York Apartment",
    description:
      "New York City's Heat Season runs from October 1 to May 31. During this period, landlords must maintain indoor temperatures of at least 68 degrees when outdoor temperatures fall below 55 degrees during the day, and at least 62 degrees overnight. Violations can be reported to 311 and HPD.",
    issueSlug: "no-heat",
  },
  {
    slug: "no-heat-illinois",
    issue: "No Heat",
    location: "Illinois",
    state: "illinois",
    title: "No Heat in Your Illinois Apartment",
    description:
      "Illinois law and the Chicago Municipal Code require landlords to provide heat capable of maintaining a minimum temperature of 68 degrees from September 15 through June 1. Chicago tenants can call 311 to report heating violations. The city can impose fines of up to $500 per day on non-compliant landlords.",
    issueSlug: "no-heat",
  },
  {
    slug: "no-heat-massachusetts",
    issue: "No Heat",
    location: "Massachusetts",
    state: "massachusetts",
    title: "No Heat in Your Massachusetts Apartment",
    description:
      "Massachusetts State Sanitary Code requires landlords to maintain a minimum temperature of 68 degrees between 7 AM and 11 PM, and 64 degrees overnight, from September 15 through June 15. Failure to provide adequate heat is a serious code violation that can result in fines and tenant remedies including rent withholding.",
    issueSlug: "no-heat",
  },
  // Water Leak × states
  {
    slug: "water-leak-florida",
    issue: "Water Leak",
    location: "Florida",
    state: "florida",
    title: "Water Leak in Your Florida Apartment",
    description:
      "Florida Statute 83.51 requires landlords to maintain the roof, windows, exterior walls, and plumbing in good repair. Water leaks in Florida's humid climate can rapidly lead to mold growth and structural damage. Tenants must provide written notice and allow 7 days for non-emergency repairs or 7 days for health and safety issues.",
    issueSlug: "water-leak",
  },
  {
    slug: "water-leak-california",
    issue: "Water Leak",
    location: "California",
    state: "california",
    title: "Water Leak in Your California Apartment",
    description:
      "California Civil Code 1941 lists waterproofing and weather protection as essential habitability requirements. Landlords must repair water leaks that cause damage to the unit. After proper notice, California tenants can use repair-and-deduct for leaks up to one month's rent or withhold rent until repairs are made.",
    issueSlug: "water-leak",
  },
  // Pest Infestation × states
  {
    slug: "pest-infestation-texas",
    issue: "Pest Infestation",
    location: "Texas",
    state: "texas",
    title: "Pest Infestation in Your Texas Apartment",
    description:
      "Texas Property Code 92.052 requires landlords to make diligent efforts to repair conditions that materially affect the health or safety of tenants. Pest infestations caused by structural deficiencies are the landlord's responsibility. Texas tenants must provide written notice and allow reasonable time for the landlord to arrange professional pest control.",
    issueSlug: "pest-infestation",
  },
  {
    slug: "pest-infestation-florida",
    issue: "Pest Infestation",
    location: "Florida",
    state: "florida",
    title: "Pest Infestation in Your Florida Apartment",
    description:
      "Florida Statute 83.51 requires landlords to exterminate rats, mice, roaches, ants, and bed bugs in rental properties. Florida's warm climate makes pest infestations particularly common and persistent. Landlords must provide professional pest control, and tenants can withhold rent after 7 days' written notice if the landlord fails to act.",
    issueSlug: "pest-infestation",
  },
  // Bed Bugs × cities
  {
    slug: "bed-bugs-nyc",
    issue: "Bed Bugs",
    location: "New York City",
    state: "new-york",
    title: "Bed Bugs in Your NYC Apartment",
    description:
      "NYC Local Law 69 requires landlords to disclose bed bug infestation history for the past year. The NYC Housing Maintenance Code designates bed bugs as a Class B violation, and landlords must hire licensed pest control operators for treatment. HPD can inspect and issue violations if the landlord fails to treat.",
    issueSlug: "bed-bugs",
  },
  {
    slug: "bed-bugs-chicago",
    issue: "Bed Bugs",
    location: "Chicago",
    state: "illinois",
    title: "Bed Bugs in Your Chicago Apartment",
    description:
      "The Chicago Residential Landlord and Tenant Ordinance requires landlords to maintain pest-free conditions. Chicago landlords are responsible for bed bug extermination in multi-unit buildings. Tenants should report infestations to the landlord in writing and contact 311 if the landlord fails to provide professional treatment.",
    issueSlug: "bed-bugs",
  },
  {
    slug: "bed-bugs-los-angeles",
    issue: "Bed Bugs",
    location: "Los Angeles",
    state: "california",
    title: "Bed Bugs in Your Los Angeles Apartment",
    description:
      "California Civil Code 1941.1 requires landlords to maintain pest-free rental units. Los Angeles landlords must hire licensed pest control for bed bug treatment. LA's Systematic Code Enforcement Program (SCEP) conducts proactive inspections, and tenants can file complaints with the LA Housing Department for untreated infestations.",
    issueSlug: "bed-bugs",
  },
  // Roaches × cities
  {
    slug: "roaches-houston",
    issue: "Roaches",
    location: "Houston",
    state: "texas",
    title: "Roaches in Your Houston Apartment",
    description:
      "Houston's warm, humid climate makes roach infestations extremely common in apartment buildings. Texas Property Code requires landlords to address conditions that affect tenant health and safety. Houston tenants should document the infestation, notify the landlord in writing, and contact the Houston Health Department if the landlord does not provide professional pest control.",
    issueSlug: "roach-infestation",
  },
  {
    slug: "roaches-nyc",
    issue: "Roaches",
    location: "New York City",
    state: "new-york",
    title: "Roaches in Your NYC Apartment",
    description:
      "NYC Housing Maintenance Code classifies roach infestations as a Class B violation requiring landlord remediation. NYC landlords must provide regular pest control services in multi-unit buildings. Tenants can call 311 to request an HPD inspection, which can result in violations and fines against the landlord.",
    issueSlug: "roach-infestation",
  },
  {
    slug: "roaches-miami",
    issue: "Roaches",
    location: "Miami",
    state: "florida",
    title: "Roaches in Your Miami Apartment",
    description:
      "Florida Statute 83.51 specifically requires landlords to exterminate roaches in rental properties. Miami-Dade County Code Enforcement can inspect and cite landlords who fail to provide pest control. Miami's tropical climate makes regular professional pest control essential, and this obligation falls on the landlord.",
    issueSlug: "roach-infestation",
  },
  // Mold × cities
  {
    slug: "mold-los-angeles",
    issue: "Mold",
    location: "Los Angeles",
    state: "california",
    title: "Mold in Your Los Angeles Apartment",
    description:
      "Los Angeles tenants are protected by California's habitability laws and LA's own housing code. The LA Housing Department investigates mold complaints through its Systematic Code Enforcement Program. Landlords must remediate mold caused by building deficiencies, and tenants can use repair-and-deduct after proper notice.",
    issueSlug: "mold",
  },
  {
    slug: "mold-houston",
    issue: "Mold",
    location: "Houston",
    state: "texas",
    title: "Mold in Your Houston Apartment",
    description:
      "Houston's high humidity makes mold a persistent problem in apartments. Texas Property Code requires landlords to address mold that affects tenant health and safety. Houston tenants should document the mold, notify the landlord in writing, and contact the Houston Health Department's Environmental Health Division if the landlord fails to remediate.",
    issueSlug: "mold",
  },
  // No Heat × cities
  {
    slug: "no-heat-chicago",
    issue: "No Heat",
    location: "Chicago",
    state: "illinois",
    title: "No Heat in Your Chicago Apartment",
    description:
      "Chicago's severe winters make heat a critical necessity. The Chicago Municipal Code requires landlords to maintain 68-degree temperatures from September 15 through June 1. Tenants can call 311 to report heating violations, and the city can impose daily fines. The Chicago Residential Landlord and Tenant Ordinance allows tenants to pursue multiple remedies.",
    issueSlug: "no-heat",
  },
  {
    slug: "no-heat-boston",
    issue: "No Heat",
    location: "Boston",
    state: "massachusetts",
    title: "No Heat in Your Boston Apartment",
    description:
      "Boston's harsh winters make adequate heating essential. Massachusetts law requires 68-degree daytime and 64-degree overnight temperatures from September 15 to June 15. Boston tenants can contact the Inspectional Services Department, and the city can issue fines and even condemn units with persistent heating failures.",
    issueSlug: "no-heat",
  },
  // Water Leak × cities
  {
    slug: "water-leak-nyc",
    issue: "Water Leak",
    location: "New York City",
    state: "new-york",
    title: "Water Leak in Your NYC Apartment",
    description:
      "NYC Housing Maintenance Code requires landlords to maintain plumbing and building structures to prevent water intrusion. Water leaks are classified as violations by HPD, and tenants can call 311 to request inspections. Persistent leaks that cause mold or structural damage can be escalated to emergency repairs.",
    issueSlug: "water-leak",
  },
  {
    slug: "water-leak-houston",
    issue: "Water Leak",
    location: "Houston",
    state: "texas",
    title: "Water Leak in Your Houston Apartment",
    description:
      "Houston's heavy rainfall and hurricane exposure make water leak prevention critical. Texas Property Code requires landlords to repair plumbing and roofing issues that cause water damage. Houston tenants must provide written notice and allow reasonable time for repair before pursuing remedies like repair-and-deduct.",
    issueSlug: "water-leak",
  },
  // Broken Locks × cities
  {
    slug: "broken-locks-chicago",
    issue: "Broken Locks",
    location: "Chicago",
    state: "illinois",
    title: "Broken Locks in Your Chicago Apartment",
    description:
      "The Chicago Residential Landlord and Tenant Ordinance requires landlords to provide and maintain secure locks on all entry points. Chicago law requires deadbolts on main entry doors. Tenants can request emergency lock repairs, and if the landlord fails to act within a reasonable time, tenants may pursue repair-and-deduct.",
    issueSlug: "broken-locks",
  },
  {
    slug: "broken-locks-nyc",
    issue: "Broken Locks",
    location: "New York City",
    state: "new-york",
    title: "Broken Locks in Your NYC Apartment",
    description:
      "NYC Administrative Code requires landlords to provide self-closing, self-locking doors with deadbolts in all residential units. Broken locks are a Class B violation that must be repaired within 30 days. Tenants can call 311 to request an HPD inspection, and landlords who fail to comply face fines.",
    issueSlug: "broken-locks",
  },
  // Electrical Problems
  {
    slug: "electrical-problems-los-angeles",
    issue: "Electrical Problems",
    location: "Los Angeles",
    state: "california",
    title: "Electrical Problems in Your Los Angeles Apartment",
    description:
      "California Civil Code 1941.1 requires landlords to maintain electrical systems that meet building codes. Los Angeles' Department of Building and Safety enforces electrical safety standards. Faulty wiring, non-functioning outlets, and exposed wires are serious fire hazards that landlords must repair promptly.",
    issueSlug: "electrical-problems",
  },
  // Plumbing
  {
    slug: "plumbing-miami",
    issue: "Plumbing Issues",
    location: "Miami",
    state: "florida",
    title: "Plumbing Issues in Your Miami Apartment",
    description:
      "Florida Statute 83.51 requires landlords to maintain plumbing in good repair. Miami-Dade County's code enforcement division investigates plumbing complaints. Broken toilets, clogged drains, and sewage backups are serious health hazards that landlords must address promptly after receiving written notice from tenants.",
    issueSlug: "plumbing",
  },
  // No Hot Water
  {
    slug: "no-hot-water-nyc",
    issue: "No Hot Water",
    location: "New York City",
    state: "new-york",
    title: "No Hot Water in Your NYC Apartment",
    description:
      "NYC Housing Maintenance Code requires landlords to provide hot water at a minimum temperature of 120 degrees at all times, year-round. Lack of hot water is a Class B violation. NYC tenants can call 311 to report the issue, and HPD can inspect and issue violations with fines for non-compliance.",
    issueSlug: "no-hot-water",
  },
  {
    slug: "no-hot-water-chicago",
    issue: "No Hot Water",
    location: "Chicago",
    state: "illinois",
    title: "No Hot Water in Your Chicago Apartment",
    description:
      "The Chicago Municipal Code requires landlords to provide hot water at a consistent, safe temperature at all times. Lack of hot water is a habitability violation under the Chicago Residential Landlord and Tenant Ordinance. Tenants can report violations to 311 and pursue remedies including rent reduction.",
    issueSlug: "no-hot-water",
  },
  // Lead Paint
  {
    slug: "lead-paint-nyc",
    issue: "Lead Paint",
    location: "New York City",
    state: "new-york",
    title: "Lead Paint in Your NYC Apartment",
    description:
      "NYC Local Law 1 (the Childhood Lead Poisoning Prevention Act) requires landlords of pre-1960 buildings to inspect for and remediate lead paint hazards, especially in units where children under 6 reside. HPD enforces lead paint rules aggressively, and landlords face significant fines for non-compliance.",
    issueSlug: "lead-paint",
  },
  {
    slug: "lead-paint-boston",
    issue: "Lead Paint",
    location: "Boston",
    state: "massachusetts",
    title: "Lead Paint in Your Boston Apartment",
    description:
      "Massachusetts has some of the strongest lead paint laws in the country. The Massachusetts Lead Law (Chapter 111, Section 197) requires landlords to de-lead units where children under 6 reside. The Childhood Lead Poisoning Prevention Program provides inspections, and landlords face criminal penalties for violations.",
    issueSlug: "lead-paint",
  },
  // Roof Leak
  {
    slug: "roof-leak-dallas",
    issue: "Roof Leak",
    location: "Dallas",
    state: "texas",
    title: "Roof Leak in Your Dallas Apartment",
    description:
      "Texas Property Code 92.052 requires landlords to repair conditions that materially affect health and safety, including roof leaks. Dallas' frequent severe weather makes roof maintenance critical. Tenants must notify the landlord in writing, and the landlord must make a diligent effort to repair the leak within a reasonable time.",
    issueSlug: "roof-leak",
  },
  {
    slug: "roof-leak-atlanta",
    issue: "Roof Leak",
    location: "Atlanta",
    state: "georgia",
    title: "Roof Leak in Your Atlanta Apartment",
    description:
      "Georgia law requires landlords to maintain the structural integrity of rental properties, including the roof. Atlanta tenants should document roof leaks thoroughly, notify the landlord in writing, and contact the City of Atlanta's Office of Buildings if the landlord fails to make repairs.",
    issueSlug: "roof-leak",
  },
  // Additional Mold × cities
  {
    slug: "mold-seattle",
    issue: "Mold",
    location: "Seattle",
    state: "washington",
    title: "Mold in Your Seattle Apartment",
    description:
      "Seattle's rainy climate makes mold prevention a critical landlord obligation. Washington's Residential Landlord-Tenant Act (RCW 59.18) requires landlords to maintain habitable conditions. The Seattle Department of Construction and Inspections enforces housing standards and investigates mold complaints in rental properties.",
    issueSlug: "mold",
  },
  {
    slug: "mold-portland",
    issue: "Mold",
    location: "Portland",
    state: "oregon",
    title: "Mold in Your Portland Apartment",
    description:
      "Oregon's damp climate makes mold a common issue in Portland apartments. Oregon Revised Statutes 90.320 requires landlords to maintain habitable premises free of health hazards. Portland's Bureau of Development Services investigates housing complaints, and tenants can pursue rent reduction for ongoing mold problems.",
    issueSlug: "mold",
  },
  {
    slug: "mold-miami",
    issue: "Mold",
    location: "Miami",
    state: "florida",
    title: "Mold in Your Miami Apartment",
    description:
      "Miami's tropical humidity creates ideal conditions for mold growth. Florida Statute 83.51 requires landlords to maintain habitable conditions, including addressing mold caused by building deficiencies. Miami-Dade County code enforcement investigates mold complaints, and tenants can withhold rent after providing 7 days' written notice.",
    issueSlug: "mold",
  },
  // Additional Pest Infestation × cities
  {
    slug: "pest-infestation-nyc",
    issue: "Pest Infestation",
    location: "New York City",
    state: "new-york",
    title: "Pest Infestation in Your NYC Apartment",
    description:
      "NYC Housing Maintenance Code classifies pest infestations as violations requiring landlord remediation. NYC landlords must provide regular pest control in multi-unit buildings. The Department of Health monitors pest complaints, and HPD can inspect and fine landlords who fail to address infestations.",
    issueSlug: "pest-infestation",
  },
  {
    slug: "pest-infestation-los-angeles",
    issue: "Pest Infestation",
    location: "Los Angeles",
    state: "california",
    title: "Pest Infestation in Your Los Angeles Apartment",
    description:
      "California Civil Code 1941.1 requires landlords to provide pest-free rental housing. Los Angeles' Systematic Code Enforcement Program proactively inspects rental properties. The LA County Department of Public Health also investigates pest complaints, and landlords must provide professional extermination services.",
    issueSlug: "pest-infestation",
  },
  {
    slug: "pest-infestation-chicago",
    issue: "Pest Infestation",
    location: "Chicago",
    state: "illinois",
    title: "Pest Infestation in Your Chicago Apartment",
    description:
      "The Chicago Residential Landlord and Tenant Ordinance requires landlords to maintain pest-free conditions. Chicago's Department of Buildings investigates pest complaints, and the city can impose fines on non-compliant landlords. Tenants should document infestations and notify the landlord in writing before contacting 311.",
    issueSlug: "pest-infestation",
  },
  // Additional No Heat × cities
  {
    slug: "no-heat-philadelphia",
    issue: "No Heat",
    location: "Philadelphia",
    state: "pennsylvania",
    title: "No Heat in Your Philadelphia Apartment",
    description:
      "Philadelphia's housing code requires landlords to maintain heating systems capable of reaching 68 degrees from October 1 through April 30. The Philadelphia Department of Licenses and Inspections investigates heating complaints. Tenants can call 311 to report heating failures, and the city can issue fines and order emergency repairs.",
    issueSlug: "no-heat",
  },
  {
    slug: "no-heat-detroit",
    issue: "No Heat",
    location: "Detroit",
    state: "michigan",
    title: "No Heat in Your Detroit Apartment",
    description:
      "Michigan law requires landlords to maintain heating systems in working order. Detroit's harsh winters make adequate heating essential for tenant safety. The Detroit Buildings, Safety Engineering and Environmental Department investigates complaints. Michigan tenants can pursue repair-and-deduct for heating emergencies.",
    issueSlug: "no-heat",
  },
  // Additional Bed Bugs
  {
    slug: "bed-bugs-philadelphia",
    issue: "Bed Bugs",
    location: "Philadelphia",
    state: "pennsylvania",
    title: "Bed Bugs in Your Philadelphia Apartment",
    description:
      "Philadelphia's housing code requires landlords to maintain pest-free conditions, including treating bed bug infestations with licensed pest control. The Philadelphia Department of Licenses and Inspections investigates complaints. Pennsylvania courts have ruled that landlords bear responsibility for bed bug infestations in multi-unit buildings.",
    issueSlug: "bed-bugs",
  },
  {
    slug: "bed-bugs-san-francisco",
    issue: "Bed Bugs",
    location: "San Francisco",
    state: "california",
    title: "Bed Bugs in Your San Francisco Apartment",
    description:
      "San Francisco's housing code requires landlords to provide pest-free rental units. The San Francisco Department of Building Inspection investigates bed bug complaints. California law holds landlords responsible for bed bug treatment, and San Francisco's rent ordinance allows tenants to petition for rent reduction due to persistent infestations.",
    issueSlug: "bed-bugs",
  },
  // Additional Roaches
  {
    slug: "roaches-atlanta",
    issue: "Roaches",
    location: "Atlanta",
    state: "georgia",
    title: "Roaches in Your Atlanta Apartment",
    description:
      "Georgia law requires landlords to maintain habitable conditions, including pest-free housing. Atlanta's warm climate makes roach infestations common, and landlords must provide professional pest control. The City of Atlanta's Office of Buildings handles housing code complaints, and tenants should document infestations and provide written notice.",
    issueSlug: "roach-infestation",
  },
  {
    slug: "roaches-dallas",
    issue: "Roaches",
    location: "Dallas",
    state: "texas",
    title: "Roaches in Your Dallas Apartment",
    description:
      "Texas Property Code requires landlords to address conditions affecting tenant health and safety, including roach infestations. Dallas' warm climate makes regular pest control essential. Tenants must notify the landlord in writing, and the Dallas Code Compliance Department investigates housing complaints when landlords fail to act.",
    issueSlug: "roach-infestation",
  },
  // Additional Water Leak
  {
    slug: "water-leak-los-angeles",
    issue: "Water Leak",
    location: "Los Angeles",
    state: "california",
    title: "Water Leak in Your Los Angeles Apartment",
    description:
      "California Civil Code 1941 requires landlords to maintain waterproofing and weather protection. Los Angeles' Housing Department investigates water leak complaints through its code enforcement program. Tenants can use repair-and-deduct for leak repairs up to one month's rent after providing proper notice to the landlord.",
    issueSlug: "water-leak",
  },
  {
    slug: "water-leak-chicago",
    issue: "Water Leak",
    location: "Chicago",
    state: "illinois",
    title: "Water Leak in Your Chicago Apartment",
    description:
      "The Chicago Residential Landlord and Tenant Ordinance requires landlords to maintain plumbing and building structures to prevent water intrusion. Chicago's Department of Buildings investigates water damage complaints. Persistent leaks can lead to mold, and tenants can pursue multiple remedies including rent abatement.",
    issueSlug: "water-leak",
  },
  // Broken Appliances
  {
    slug: "broken-appliances-houston",
    issue: "Broken Appliances",
    location: "Houston",
    state: "texas",
    title: "Broken Appliances in Your Houston Apartment",
    description:
      "Texas Property Code requires landlords to maintain appliances provided as part of the lease in working order. Houston tenants must notify the landlord in writing and allow reasonable time for repair. If the landlord fails to fix or replace broken appliances, tenants can pursue repair-and-deduct or lease termination.",
    issueSlug: "broken-appliances",
  },
  {
    slug: "broken-appliances-los-angeles",
    issue: "Broken Appliances",
    location: "Los Angeles",
    state: "california",
    title: "Broken Appliances in Your Los Angeles Apartment",
    description:
      "California law requires landlords to maintain appliances included in the rental agreement in safe, working condition. Los Angeles' housing code enforcement investigates complaints about broken appliances that affect habitability, such as refrigerators and stoves. Tenants can use repair-and-deduct after proper written notice.",
    issueSlug: "broken-appliances",
  },
  // Additional Electrical Problems
  {
    slug: "electrical-problems-nyc",
    issue: "Electrical Problems",
    location: "New York City",
    state: "new-york",
    title: "Electrical Problems in Your NYC Apartment",
    description:
      "NYC Housing Maintenance Code requires landlords to maintain electrical systems to meet building codes. Faulty wiring and non-functioning outlets are classified as violations by HPD. Tenants should report electrical hazards immediately by calling 311, as these pose serious fire and electrocution risks.",
    issueSlug: "electrical-problems",
  },
  // Additional Plumbing
  {
    slug: "plumbing-chicago",
    issue: "Plumbing Issues",
    location: "Chicago",
    state: "illinois",
    title: "Plumbing Issues in Your Chicago Apartment",
    description:
      "The Chicago Residential Landlord and Tenant Ordinance requires landlords to maintain plumbing systems in working order. Clogged drains, broken toilets, and sewage backups are serious health hazards. Chicago tenants can call 311 to report plumbing violations, and the city's Department of Buildings investigates housing complaints.",
    issueSlug: "plumbing",
  },
]

function getPageBySlug(slug: string): RepairPage | undefined {
  return REPAIR_PAGES.find((p) => p.slug === slug)
}

export function generateStaticParams() {
  return REPAIR_PAGES.map((page) => ({ slug: page.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const page = getPageBySlug(slug)
  if (!page) return { title: "Not Found" }
  return {
    title: `${page.title} | RepairDemand`,
    description: `${page.issue} in your ${page.location} apartment? Your landlord must fix it. Generate a demand letter citing ${page.location} habitability laws.`,
  }
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const page = getPageBySlug(slug)
  if (!page) notFound()

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-blue-50 to-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Badge variant="accent">
              <MapPin className="mr-1 h-3 w-3" />
              {page.location}
            </Badge>
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            {page.issue} in Your {page.location} Apartment?
            <br />
            <span className="text-blue-600">
              Your Landlord Must Fix It.
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600 sm:text-xl">
            Send a formal demand letter citing {page.location}&apos;s specific
            habitability laws. Create a legal paper trail. Get repairs done.
          </p>
          <div className="mt-10">
            <Button asChild size="xl" className="w-full sm:w-auto">
              <Link href="/letter">
                Generate Your Demand Letter
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
          <p className="mt-4 text-sm text-gray-500">
            Takes about 5 minutes. No account needed.
          </p>
        </div>
      </section>

      {/* About the Issue */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-blue-600 flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                {page.issue} in {page.location}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed">
                {page.description}
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* State Laws */}
      <section className="bg-gray-50 py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Your Rights in {page.location}
          </h2>
          <p className="mt-4 text-gray-600">
            {page.location} tenants have strong legal protections when it comes
            to {page.issue.toLowerCase()} and other habitability issues. Your
            landlord is legally required to maintain safe, livable conditions.
          </p>
          <div className="mt-8 space-y-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <Shield className="mt-0.5 h-6 w-6 flex-shrink-0 text-blue-600" />
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Implied Warranty of Habitability
                    </h3>
                    <p className="mt-1 text-gray-600">
                      Your landlord must maintain your apartment in a condition
                      fit for human habitation. {page.issue} that poses health
                      or safety risks is a violation of this warranty.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <Scale className="mt-0.5 h-6 w-6 flex-shrink-0 text-blue-600" />
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Legal Remedies Available
                    </h3>
                    <p className="mt-1 text-gray-600">
                      If your landlord fails to make repairs after proper notice,
                      you may have the right to withhold rent, repair-and-deduct,
                      or terminate your lease depending on your state&apos;s laws.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <FileText className="mt-0.5 h-6 w-6 flex-shrink-0 text-blue-600" />
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Retaliation Protection
                    </h3>
                    <p className="mt-1 text-gray-600">
                      Your landlord cannot evict you or raise your rent in
                      retaliation for requesting repairs or reporting code
                      violations. This protection is established in law.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="mt-6">
            <Button asChild variant="outline">
              <Link href={`/states/${page.state}`}>
                View All {page.location} Tenant Rights
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Steps to Take */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            What to Do About {page.issue} in Your Apartment
          </h2>
          <ol className="mt-8 space-y-6">
            <li className="flex items-start gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                1
              </span>
              <div>
                <h3 className="font-semibold text-gray-900">
                  Document Everything
                </h3>
                <p className="mt-1 text-gray-600">
                  Take photos and videos with timestamps. Note dates, severity,
                  and any health effects. Keep all written communications with
                  your landlord.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                2
              </span>
              <div>
                <h3 className="font-semibold text-gray-900">
                  Notify Your Landlord in Writing
                </h3>
                <p className="mt-1 text-gray-600">
                  Written notice is required in most states before you can pursue
                  legal remedies. Email or certified mail creates a clear record.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                3
              </span>
              <div>
                <h3 className="font-semibold text-gray-900">
                  Send a Formal Demand Letter
                </h3>
                <p className="mt-1 text-gray-600">
                  A demand letter citing {page.location}&apos;s specific
                  habitability laws puts your landlord on formal legal notice and
                  creates the documentation you need.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                4
              </span>
              <div>
                <h3 className="font-semibold text-gray-900">
                  Contact Code Enforcement if Needed
                </h3>
                <p className="mt-1 text-gray-600">
                  If your landlord does not respond within a reasonable time, file
                  a complaint with your local code enforcement or health
                  department.
                </p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-600 py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white">
            Don&apos;t Wait. Make It Official.
          </h2>
          <p className="mt-4 text-blue-100">
            A formal demand letter citing {page.location} law is the most
            effective first step to getting {page.issue.toLowerCase()} fixed in
            your apartment.
          </p>
          <div className="mt-8">
            <Button
              asChild
              size="xl"
              variant="accent"
              className="w-full sm:w-auto"
            >
              <Link href="/letter">
                Generate Your Letter &mdash; $29
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
          <div className="mt-6 flex items-center justify-center gap-6 text-sm text-blue-100">
            <span className="flex items-center gap-1">
              <CheckCircle className="h-4 w-4 text-blue-200" />
              State-specific laws
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle className="h-4 w-4 text-blue-200" />
              Ready in minutes
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle className="h-4 w-4 text-blue-200" />
              Certified mail option
            </span>
          </div>
        </div>
      </section>

      {/* Related Links */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900">Learn More</h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Link href={`/issues/${page.issueSlug}`}>
              <Card className="hover:shadow-md hover:border-blue-200 transition-all cursor-pointer h-full">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-gray-900">
                    {page.issue} Guide
                  </h3>
                  <p className="mt-1 text-sm text-gray-600">
                    Health risks, documentation tips, and legal rights for{" "}
                    {page.issue.toLowerCase()} issues.
                  </p>
                </CardContent>
              </Card>
            </Link>
            <Link href={`/states/${page.state}`}>
              <Card className="hover:shadow-md hover:border-blue-200 transition-all cursor-pointer h-full">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-gray-900">
                    {page.location} Tenant Rights
                  </h3>
                  <p className="mt-1 text-sm text-gray-600">
                    Full guide to habitability laws, landlord deadlines, and
                    tenant remedies in {page.location}.
                  </p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
