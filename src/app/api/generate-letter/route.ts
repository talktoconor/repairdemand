import Anthropic from "@anthropic-ai/sdk";

const MOCK_LETTER = `DEMAND LETTER FOR REPAIR

[Date]

[Landlord Name]
[Landlord Address]

RE: Demand for Immediate Repair at [Property Address]

Dear [Landlord Name],

I am writing to formally notify you of serious habitability issues at the above-referenced property that require your immediate attention and repair.

As your tenant, I am protected under the implied warranty of habitability, which requires landlords to maintain rental properties in a condition fit for human habitation. The following issues have been present and unresolved:

1. [Issue descriptions would appear here]

These conditions have persisted for [duration], during which time I have [prior notice details]. Despite these efforts, no adequate repairs have been made.

I hereby demand that all identified issues be repaired within fourteen (14) days of receipt of this letter. Failure to do so may result in the exercise of my legal remedies, which may include but are not limited to:

- Repair and deduct
- Rent withholding
- Filing a complaint with local housing authorities
- Pursuing legal action for breach of the implied warranty of habitability

DISCLAIMER: This letter is for informational purposes only and does not constitute legal advice. You may wish to consult with a licensed attorney regarding your specific situation.

Sincerely,
[Tenant Name]

---
[Generated in development mode - connect an Anthropic API key for production letters]`;

function buildPrompt({
  issues,
  duration,
  priorNotice,
  state,
  address,
  landlordName,
  landlordAddress,
  tenantName,
}: {
  issues: string;
  duration: string;
  priorNotice: string;
  state: string;
  address: string;
  landlordName: string;
  landlordAddress: string;
  tenantName: string;
}): string {
  const today = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return `You are a legal document assistant. Generate a formal demand letter from a tenant to their landlord regarding unresolved repair issues at a rental property.

Use the following information to write the letter:

- Tenant Name: ${tenantName}
- Property Address: ${address}
- State: ${state}
- Landlord Name: ${landlordName}
- Landlord Address: ${landlordAddress || "N/A"}
- Repair Issues: ${issues}
- How Long Issues Have Persisted: ${duration || "an extended period"}
- Prior Notice Given to Landlord: ${priorNotice || "Verbal notice was provided previously"}
- Today's Date: ${today}

Requirements for the letter:
1. Format it as a formal legal demand letter with today's date, addresses, and a subject line.
2. Address it from the tenant to the landlord.
3. Cite the specific implied warranty of habitability laws and tenant protection statutes for the state of ${state}. Reference the actual statute numbers (e.g., for California cite Civil Code Section 1941-1942.5, for New York cite Real Property Law Section 235-b, etc.).
4. Clearly describe each repair issue listed and explain how it affects habitability.
5. State how long the issues have persisted and reference any prior notice the tenant has given.
6. Set a reasonable deadline of 14 days from receipt of the letter for the landlord to complete repairs.
7. List the tenant's legal remedies if repairs are not made within the deadline, including: repair and deduct, rent withholding or escrow, filing complaints with local housing or code enforcement authorities, and pursuing legal action for breach of the implied warranty of habitability or constructive eviction.
8. Maintain a professional, firm, and clear tone throughout. This is a formal demand, not a casual request.
9. End the letter with a signature line for the tenant.
10. After the signature, include this exact disclaimer on its own line: "DISCLAIMER: This letter was generated using an AI-powered tool and is for informational purposes only. It does not constitute legal advice, and no attorney-client relationship is created by its use. Laws vary by jurisdiction and may change. You should consult with a licensed attorney in your state for advice regarding your specific situation."

Do not include any commentary, preamble, or explanation outside the letter itself. Output only the letter text.`;
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const issues = formData.get("issues") as string;
    const duration = formData.get("duration") as string;
    const priorNotice = formData.get("priorNotice") as string;
    const state = formData.get("state") as string;
    const address = formData.get("address") as string;
    const landlordName = formData.get("landlordName") as string;
    const landlordAddress = formData.get("landlordAddress") as string;
    const tenantName = formData.get("tenantName") as string;

    if (!issues || !state || !address || !landlordName || !tenantName) {
      return Response.json(
        {
          error: "Missing required fields",
          details:
            "issues, state, address, landlordName, and tenantName are required",
        },
        { status: 400 }
      );
    }

    // If no API key is configured, return a mock letter for development
    if (!process.env.ANTHROPIC_API_KEY) {
      console.warn(
        "ANTHROPIC_API_KEY not set - returning mock letter for development"
      );
      const devLetter = MOCK_LETTER.replace("[Date]", new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }))
        .replace(/\[Landlord Name\]/g, landlordName)
        .replace("[Landlord Address]", landlordAddress || "")
        .replace("[Property Address]", address)
        .replace("[Issue descriptions would appear here]", issues)
        .replace("[duration]", duration || "an extended period")
        .replace(
          "[prior notice details]",
          priorNotice || "previously notified you verbally"
        )
        .replace("[Tenant Name]", tenantName);

      return Response.json({ letter: devLetter, mode: "development" });
    }

    const prompt = buildPrompt({
      issues,
      duration,
      priorNotice,
      state,
      address,
      landlordName,
      landlordAddress,
      tenantName,
    });

    const client = new Anthropic();
    const message = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 2000,
      messages: [{ role: "user", content: prompt }],
    });

    const textBlock = message.content.find((block) => block.type === "text");
    if (!textBlock || textBlock.type !== "text") {
      return Response.json(
        { error: "Failed to generate letter content" },
        { status: 500 }
      );
    }

    return Response.json({ letter: textBlock.text });
  } catch (error) {
    console.error("Error generating letter:", error);

    if (error instanceof Anthropic.APIError) {
      return Response.json(
        {
          error: "AI service error",
          details: error.message,
        },
        { status: error.status || 500 }
      );
    }

    return Response.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
