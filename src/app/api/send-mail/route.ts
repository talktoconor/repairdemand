const VALID_ACTIONS = [
  "certified-mail",
  "email-confirmation",
  "follow-up",
] as const;

type MailAction = (typeof VALID_ACTIONS)[number];

function isValidAction(action: string): action is MailAction {
  return VALID_ACTIONS.includes(action as MailAction);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, ...data } = body;

    if (!action || !isValidAction(action)) {
      return Response.json(
        {
          error: "Invalid action",
          details: `action must be one of: ${VALID_ACTIONS.join(", ")}`,
        },
        { status: 400 }
      );
    }

    switch (action) {
      case "certified-mail": {
        // TODO: Integrate with Lob API to send certified mail
        // Required data: letterContent, recipientName, recipientAddress, returnAddress
        console.log("Certified mail requested:", {
          recipient: data.recipientName,
          address: data.recipientAddress,
        });

        return Response.json({
          success: true,
          message: "certified-mail queued",
          // trackingNumber would come from Lob in production
        });
      }

      case "email-confirmation": {
        // TODO: Integrate with Resend to send confirmation email
        // Required data: to, tenantName, letterSummary
        console.log("Email confirmation requested:", {
          to: data.to,
        });

        return Response.json({
          success: true,
          message: "email-confirmation queued",
        });
      }

      case "follow-up": {
        // TODO: Integrate with Resend for scheduled follow-up
        // Triggered at day 15 after letter sent
        // Required data: to, tenantName, originalLetterDate, landlordName
        console.log("Follow-up email requested:", {
          to: data.to,
          scheduledFor: data.scheduledFor,
        });

        return Response.json({
          success: true,
          message: "follow-up queued",
        });
      }
    }
  } catch (error) {
    console.error("Error in send-mail handler:", error);
    return Response.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
