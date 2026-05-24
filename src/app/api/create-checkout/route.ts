import Stripe from "stripe";

const TIERS = {
  standard: {
    amount: 2900,
    name: "RepairDemand Standard Letter",
    description: "AI-generated demand letter with PDF download",
  },
  certified: {
    amount: 4900,
    name: "RepairDemand Certified Letter",
    description:
      "AI-generated demand letter with certified mail delivery and tracking",
  },
} as const;

type Tier = keyof typeof TIERS;

function isValidTier(tier: string): tier is Tier {
  return tier === "standard" || tier === "certified";
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { tier, letterData } = body;

    if (!tier || !isValidTier(tier)) {
      return Response.json(
        {
          error: "Invalid tier",
          details: 'tier must be "standard" or "certified"',
        },
        { status: 400 }
      );
    }

    const siteUrl =
      process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3012";

    if (!process.env.STRIPE_SECRET_KEY) {
      console.warn(
        "STRIPE_SECRET_KEY not set - returning dev mode checkout response"
      );
      return Response.json({
        url: `${siteUrl}/success?session_id=dev_${Date.now()}`,
        mode: "development",
      });
    }

    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: "2026-04-22.dahlia",
    });

    const tierConfig = TIERS[tier];
    const d = letterData || {};

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: tierConfig.name,
              description: tierConfig.description,
            },
            unit_amount: tierConfig.amount,
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${siteUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/letter?canceled=true`,
      metadata: {
        tier,
        sendCertified: tier === "certified" ? "true" : "false",
        issues: Array.isArray(d.issues) ? d.issues.join("; ") : "",
        duration: d.duration || "",
        priorNotice: d.priorNotice || "",
        state: d.state || "",
        propertyAddress: d.propertyAddress || "",
        landlordName: d.landlordName || "",
        landlordAddress: d.landlordAddress || "",
        tenantName: d.tenantName || "",
      },
    });

    return Response.json({ url: session.url });
  } catch (error) {
    console.error("Error creating checkout session:", error);

    if (error instanceof Stripe.errors.StripeError) {
      return Response.json(
        {
          error: "Payment service error",
          details: error.message,
        },
        { status: error.statusCode || 500 }
      );
    }

    return Response.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
