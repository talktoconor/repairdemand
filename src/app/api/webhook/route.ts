import Stripe from "stripe";

export async function POST(request: Request) {
  // If no Stripe key is configured, acknowledge but skip processing
  if (!process.env.STRIPE_SECRET_KEY) {
    console.warn("STRIPE_SECRET_KEY not set - webhook handler inactive");
    return Response.json(
      { error: "Webhook handler not configured" },
      { status: 503 }
    );
  }

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: "2026-04-22.dahlia",
  });

  const body = await request.text();
  const sig = request.headers.get("stripe-signature");

  if (!sig) {
    return Response.json(
      { error: "Missing stripe-signature header" },
      { status: 400 }
    );
  }

  if (!process.env.STRIPE_WEBHOOK_SECRET) {
    console.error("STRIPE_WEBHOOK_SECRET not configured");
    return Response.json(
      { error: "Webhook secret not configured" },
      { status: 500 }
    );
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown error";
    console.error("Webhook signature verification failed:", message);
    return Response.json(
      { error: "Webhook signature verification failed" },
      { status: 400 }
    );
  }

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;
      const tier = session.metadata?.tier;
      const letterData = session.metadata?.letterData;

      console.log("Payment completed:", {
        sessionId: session.id,
        tier,
        customerEmail: session.customer_details?.email,
        amountTotal: session.amount_total,
      });

      // TODO: Generate PDF from letter data
      // TODO: Send confirmation email via Resend
      // TODO: If certified tier, trigger Lob certified mail
      // TODO: Schedule 15-day follow-up email

      if (letterData) {
        try {
          const parsed = JSON.parse(letterData);
          console.log("Letter data received for processing:", {
            state: parsed.state,
            tier,
          });
        } catch {
          console.error("Failed to parse letter metadata");
        }
      }

      break;
    }

    case "checkout.session.expired": {
      const session = event.data.object as Stripe.Checkout.Session;
      console.log("Checkout session expired:", session.id);
      break;
    }

    default: {
      console.log("Unhandled webhook event type:", event.type);
    }
  }

  return Response.json({ received: true });
}
