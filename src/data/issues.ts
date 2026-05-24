export interface Issue {
  slug: string
  name: string
  shortName: string
  icon: string
  description: string
  healthRisks: string[]
  landlordObligation: string
  howToDocument: string[]
  whatToDo: string[]
}

export const ISSUES: Issue[] = [
  {
    slug: "mold",
    name: "Mold & Mildew",
    shortName: "Mold",
    icon: "🦠",
    description: "Mold growth in your apartment is a serious health hazard. Your landlord is legally required to address mold problems that make your home unsafe.",
    healthRisks: ["Respiratory infections and asthma attacks", "Allergic reactions (sneezing, rashes, eye irritation)", "Chronic sinus infections", "Weakened immune system over time"],
    landlordObligation: "Under the implied warranty of habitability, your landlord must maintain a mold-free living environment. Mold caused by structural issues like leaks, poor ventilation, or water damage is the landlord's responsibility to fix.",
    howToDocument: ["Take clear photos of all mold growth with timestamps", "Note the size and location of affected areas", "Keep records of any health symptoms", "Save all written communications with your landlord about the issue"],
    whatToDo: ["Notify your landlord in writing immediately", "Request a professional mold inspection", "If landlord refuses, file a code enforcement complaint", "Send a formal demand letter citing habitability laws", "Consider rent withholding if allowed in your state"],
  },
  {
    slug: "no-heat",
    name: "No Heat",
    shortName: "No Heat",
    icon: "🥶",
    description: "Lack of heat during cold months is one of the most serious habitability violations. Your landlord must provide adequate heating.",
    healthRisks: ["Hypothermia risk, especially for children and elderly", "Increased illness and respiratory problems", "Frozen pipes causing water damage", "Dangerous use of space heaters"],
    landlordObligation: "Landlords must provide and maintain heating systems that can keep units at a reasonable temperature (typically 65-68°F) during heating season. This is a fundamental habitability requirement.",
    howToDocument: ["Record indoor temperatures with a thermometer (photos with timestamps)", "Note dates and times heating was unavailable", "Document any temporary heating methods you had to use", "Save utility bills showing the heating system is the landlord's responsibility"],
    whatToDo: ["Contact your landlord immediately — no heat is an emergency", "If landlord is unreachable, contact code enforcement", "Document everything in writing", "Send a formal demand letter", "Some states allow emergency repair-and-deduct for heating"],
  },
  {
    slug: "pest-infestation",
    name: "Pest Infestation",
    shortName: "Pests",
    icon: "🐛",
    description: "Pest infestations including roaches, mice, rats, and other vermin violate habitability standards. Your landlord must provide pest control.",
    healthRisks: ["Disease transmission (salmonella, hantavirus)", "Asthma triggers from pest droppings", "Allergic reactions", "Contaminated food and surfaces", "Psychological distress"],
    landlordObligation: "Landlords must maintain pest-free conditions in rental units. Infestations caused by structural issues (cracks, gaps, poor waste management) are the landlord's responsibility.",
    howToDocument: ["Photograph evidence of pests and droppings", "Note where and when you see pests", "Keep records of any pest control you paid for yourself", "Document structural issues allowing pest entry"],
    whatToDo: ["Report the infestation to your landlord in writing", "Request professional pest control treatment", "File a health department complaint if landlord refuses", "Send a formal demand letter", "Keep receipts if you pay for pest control yourself"],
  },
  {
    slug: "water-leak",
    name: "Water Leak / Flooding",
    shortName: "Water Leak",
    icon: "💧",
    description: "Water leaks and flooding can cause structural damage, mold growth, and health hazards. Your landlord must fix leaks promptly.",
    healthRisks: ["Mold and mildew growth", "Structural damage and collapse risk", "Electrical hazards", "Slip and fall injuries", "Damage to personal property"],
    landlordObligation: "Landlords must maintain plumbing systems and building structures to prevent water intrusion. Leaks from the building envelope, plumbing, or roof are the landlord's responsibility.",
    howToDocument: ["Photograph all water damage immediately", "Video active leaks if possible", "Note the source and extent of water damage", "Document damage to your personal belongings", "Record dates of each occurrence"],
    whatToDo: ["Report the leak to your landlord immediately", "Take steps to prevent further damage (move belongings, use buckets)", "Follow up in writing", "File a code enforcement complaint if not fixed promptly", "Send a formal demand letter"],
  },
  {
    slug: "no-hot-water",
    name: "No Hot Water",
    shortName: "No Hot Water",
    icon: "🚿",
    description: "Hot water is a basic necessity. Your landlord is legally required to provide consistent hot water to your apartment.",
    healthRisks: ["Inability to properly sanitize and clean", "Increased illness risk", "Hardship for families with children", "Health code violations"],
    landlordObligation: "Providing hot water is a fundamental habitability requirement in every state. Landlords must maintain water heaters and plumbing to ensure consistent hot water supply.",
    howToDocument: ["Record dates and times without hot water", "Test and document water temperature", "Note how long outages last", "Keep written records of reports to landlord"],
    whatToDo: ["Notify your landlord in writing", "Allow reasonable time for repair (usually 24-48 hours)", "If not fixed, contact code enforcement", "Send a formal demand letter", "Consider repair-and-deduct if allowed in your state"],
  },
  {
    slug: "broken-appliances",
    name: "Broken Appliances",
    shortName: "Appliances",
    icon: "🔧",
    description: "If your landlord provided appliances as part of your lease, they are responsible for maintaining them in working order.",
    healthRisks: ["Food safety issues without working refrigerator", "Fire hazards from malfunctioning appliances", "Carbon monoxide risk from faulty gas appliances", "Inability to prepare safe meals"],
    landlordObligation: "Appliances provided by the landlord as part of the rental agreement must be maintained in safe, working condition. This includes refrigerators, stoves, ovens, and any other included appliances.",
    howToDocument: ["List all broken appliances with specific issues", "Photograph the condition of each appliance", "Note when each appliance stopped working", "Reference your lease regarding provided appliances"],
    whatToDo: ["Report broken appliances in writing", "Reference your lease terms for included appliances", "Give landlord reasonable time to repair or replace", "Send a formal demand letter if not addressed", "Consider repair-and-deduct for essential appliances"],
  },
  {
    slug: "electrical-problems",
    name: "Electrical Problems",
    shortName: "Electrical",
    icon: "⚡",
    description: "Electrical hazards are extremely dangerous. Faulty wiring, exposed wires, and non-functioning outlets pose fire and electrocution risks.",
    healthRisks: ["Electrocution risk", "House fire hazard", "Power surges damaging electronics", "Inability to use necessary medical equipment"],
    landlordObligation: "Landlords must maintain electrical systems to meet building codes. All wiring, outlets, and electrical panels must be safe and functional.",
    howToDocument: ["Photograph any visible electrical hazards", "Note which outlets or circuits are not working", "Document any sparking, burning smells, or flickering lights", "Record dates of each issue"],
    whatToDo: ["Report electrical hazards immediately — this is a safety emergency", "Do not attempt electrical repairs yourself", "Contact code enforcement if landlord does not respond quickly", "Send a formal demand letter", "If dangerous, contact the fire department"],
  },
  {
    slug: "plumbing",
    name: "Plumbing Issues",
    shortName: "Plumbing",
    icon: "🚽",
    description: "Working plumbing is essential for a habitable home. Clogged drains, broken toilets, and sewage backups must be fixed by your landlord.",
    healthRisks: ["Sewage exposure and disease", "Water damage and mold growth", "Unsanitary living conditions", "Pest attraction"],
    landlordObligation: "Landlords must maintain all plumbing fixtures and systems in working order. This includes toilets, sinks, bathtubs, and drain systems.",
    howToDocument: ["Photograph plumbing problems", "Video any active leaks or backups", "Note how long the issue has persisted", "Document any health code violations"],
    whatToDo: ["Report plumbing issues in writing immediately", "For sewage backups, contact the health department", "Follow up with landlord in writing", "Send a formal demand letter", "File a code enforcement complaint"],
  },
  {
    slug: "broken-locks",
    name: "Broken Locks / Security Issues",
    shortName: "Security",
    icon: "🔒",
    description: "Your landlord must provide secure locks on all entry points. Broken locks and security issues put your safety at risk.",
    healthRisks: ["Vulnerability to break-ins and theft", "Personal safety risk", "Inability to secure your home", "Psychological distress and anxiety"],
    landlordObligation: "Landlords must provide functioning locks on all exterior doors and accessible windows. Many jurisdictions require deadbolts on main entry doors.",
    howToDocument: ["Photograph broken or non-functioning locks", "Note which doors or windows are affected", "Document any security incidents that resulted", "Record dates you reported the issue"],
    whatToDo: ["Report broken locks immediately — this is a safety issue", "Request emergency repair", "If landlord does not respond within 24 hours, consider repair-and-deduct", "File a police report if there is a security incident", "Send a formal demand letter"],
  },
  {
    slug: "lead-paint",
    name: "Lead Paint",
    shortName: "Lead Paint",
    icon: "🎨",
    description: "Lead paint is extremely dangerous, especially for children. Properties built before 1978 may contain lead paint that must be properly managed.",
    healthRisks: ["Lead poisoning (especially dangerous for children under 6)", "Neurological damage and developmental delays", "Kidney damage", "Reproductive problems"],
    landlordObligation: "Under federal law, landlords must disclose known lead paint hazards in pre-1978 buildings. Many states require landlords to remediate lead paint hazards, especially in units with children.",
    howToDocument: ["Photograph peeling, chipping, or deteriorating paint", "Note the age of the building", "Get a lead paint test kit or professional inspection", "Document any health symptoms, especially in children"],
    whatToDo: ["Request a lead paint inspection from your landlord", "Contact your local health department for testing", "If lead is confirmed, demand professional remediation", "Send a formal demand letter", "Do NOT attempt to remove lead paint yourself"],
  },
  {
    slug: "bed-bugs",
    name: "Bed Bugs",
    shortName: "Bed Bugs",
    icon: "🛏️",
    description: "Bed bug infestations are a growing problem. In most states, your landlord is responsible for professional extermination.",
    healthRisks: ["Itchy bites and skin reactions", "Allergic reactions", "Secondary skin infections from scratching", "Insomnia and psychological distress", "Anemia in severe cases"],
    landlordObligation: "Most states hold landlords responsible for bed bug extermination, especially in multi-unit buildings. Landlords must hire professional pest control — DIY treatments are not sufficient.",
    howToDocument: ["Photograph bed bugs and bites", "Collect specimens if possible (tape them to paper)", "Note where and when you first noticed them", "Document the extent of the infestation", "Keep receipts for any laundering or disposal of infested items"],
    whatToDo: ["Report to your landlord in writing immediately", "Request professional pest control treatment", "Do not attempt DIY treatment — it can spread the infestation", "Launder bedding and clothing in hot water", "Send a formal demand letter if landlord refuses treatment"],
  },
  {
    slug: "roach-infestation",
    name: "Roach Infestation",
    shortName: "Roaches",
    icon: "🪳",
    description: "Cockroach infestations are a serious health hazard and habitability violation. Your landlord must provide professional extermination.",
    healthRisks: ["Asthma and allergy triggers", "Disease transmission (salmonella, E. coli)", "Food contamination", "Psychological distress"],
    landlordObligation: "Landlords must maintain pest-free conditions. Roach infestations in multi-unit buildings are almost always the landlord's responsibility to address with professional pest control.",
    howToDocument: ["Photograph roaches and droppings", "Note the severity and areas affected", "Document any food contamination", "Keep records of all reports to landlord"],
    whatToDo: ["Report to your landlord in writing", "Request professional extermination", "File a health department complaint if not addressed", "Send a formal demand letter", "Keep the unit clean but understand this alone won't solve a structural pest problem"],
  },
  {
    slug: "roof-leak",
    name: "Roof Leak",
    shortName: "Roof Leak",
    icon: "🏠",
    description: "Roof leaks can cause extensive water damage, mold growth, and structural problems. Your landlord must maintain the roof.",
    healthRisks: ["Mold and mildew growth", "Structural weakening and collapse risk", "Electrical hazards from water near wiring", "Damage to personal property", "Slip and fall hazards"],
    landlordObligation: "Roof maintenance and repair is a fundamental landlord obligation. The building envelope must protect tenants from weather and water intrusion.",
    howToDocument: ["Photograph water stains, drips, and damage", "Place containers to catch water and photograph them", "Document damage to your belongings", "Note weather conditions when leaks occur", "Record dates and severity of each occurrence"],
    whatToDo: ["Report the roof leak to your landlord immediately", "Move belongings away from affected areas", "Document all damage thoroughly", "Follow up in writing", "Send a formal demand letter if not repaired promptly"],
  },
]

export const ISSUE_CHECKBOXES = [
  "Mold/mildew", "No heat", "No hot water", "No running water",
  "Pest infestation", "Water leak/flooding", "Broken appliances",
  "Electrical issues", "Plumbing issues", "Broken windows/doors",
  "Broken locks/security", "Roof leak", "Structural damage",
  "Lead paint", "Asbestos", "No smoke detectors",
  "Elevator broken", "Trash/debris in common areas", "Other",
]

export function getIssueBySlug(slug: string): Issue | undefined {
  return ISSUES.find((i) => i.slug === slug)
}
