import Stripe from "stripe";

function parseAddress(raw: string) {
  const parts = raw.split(",").map((s) => s.trim());
  if (parts.length >= 3) {
    const stateZip = parts[parts.length - 1].split(/\s+/);
    const zip = stateZip.pop() || "";
    const state = stateZip.join(" ");
    const city = parts[parts.length - 2];
    const line1 = parts.slice(0, parts.length - 2).join(", ");
    return {
      address_line1: line1,
      address_city: city,
      address_state: state,
      address_zip: zip,
      address_country: "US" as const,
    };
  }
  return { address_line1: raw, address_country: "US" as const };
}

export async function POST(request: Request) {
  try {
    const { sessionId, letterHtml } = await request.json();

    if (!sessionId) {
      return Response.json({ error: "Missing session ID" }, { status: 400 });
    }

    if (!process.env.STRIPE_SECRET_KEY) {
      return Response.json(
        {
          trackingNumber: "DEV-9400-1234-5678-9012-3456-78",
          expectedDelivery: "3-5 business days",
          carrier: "USPS",
          letterId: `dev_ltr_${Date.now()}`,
        }
      );
    }

    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: "2026-04-22.dahlia",
    });

    const session = await stripe.checkout.sessions.retrieve(sessionId);
    if (session.payment_status !== "paid") {
      return Response.json({ error: "Payment not completed" }, { status: 403 });
    }

    const m = session.metadata!;
    if (m.sendCertified !== "true") {
      return Response.json(
        { error: "Certified mail not purchased" },
        { status: 400 }
      );
    }

    if (!m.landlordAddress || !m.propertyAddress) {
      return Response.json(
        { error: "Both sender and recipient addresses are required" },
        { status: 400 }
      );
    }

    const lobApiKey = process.env.LOB_API_KEY;
    if (!lobApiKey) {
      return Response.json(
        { error: "Mail service not configured" },
        { status: 500 }
      );
    }

    const lobRes = await fetch("https://api.lob.com/v1/letters", {
      method: "POST",
      headers: {
        Authorization: `Basic ${Buffer.from(lobApiKey + ":").toString("base64")}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        description: `Repair demand letter to ${m.landlordName}`,
        to: {
          name: m.landlordName,
          ...parseAddress(m.landlordAddress),
        },
        from: {
          name: m.tenantName,
          ...parseAddress(m.propertyAddress),
        },
        file: `<html><body style="font-family: Georgia, serif; font-size: 12pt; line-height: 1.6; margin: 1in; white-space: pre-wrap;">${letterHtml}</body></html>`,
        color: false,
        mail_type: "usps_first_class",
        extra_service: "certified",
        return_envelope: false,
      }),
    });

    const lobData = await lobRes.json();

    if (!lobRes.ok) {
      console.error("Lob API error:", lobData);
      return Response.json(
        { error: "Failed to send certified mail" },
        { status: 500 }
      );
    }

    return Response.json({
      trackingNumber: lobData.tracking_number,
      expectedDelivery: lobData.expected_delivery_date,
      carrier: "USPS",
      letterId: lobData.id,
    });
  } catch (err) {
    console.error("Certified mail error:", err);
    return Response.json(
      { error: "Failed to send certified mail" },
      { status: 500 }
    );
  }
}
