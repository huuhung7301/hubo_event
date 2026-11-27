import { NextResponse } from "next/server";
import { Resend } from "resend";

const resendApiKey = process.env.RESEND_API_KEY;
const adminEmail = process.env.CONTACT_ADMIN_EMAIL ?? "huuhung7301@gmail.com";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: string;
      email?: string;
      phone?: string;
      eventType?: string;
      eventDate?: string;
      guests?: string;
      suburb?: string;
      budget?: string;
      message?: string;
      inspiration?: string;
    };

    if (!body.name?.trim() || !body.email?.trim()) {
      return NextResponse.json(
        { success: false, error: "Name and email are required." },
        { status: 400 },
      );
    }

    const submittedAt = new Date().toISOString();
const webhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL;
const webhookSecret = process.env.GOOGLE_SHEET_WEBHOOK_SECRET;

console.log("[Google Sheets] Starting integration");
console.log("[Google Sheets] Webhook configured:", !!webhookUrl);
console.log("[Google Sheets] Secret configured:", !!webhookSecret);

if (!webhookUrl) {
  console.error("[Google Sheets] Webhook URL is missing.");
} else {
  try {
    const payload = {
      ...body,
      submittedAt,
      secret: webhookSecret,
    };

    // Log outgoing data without exposing the secret.
    // Only enable this during testing.
    if (process.env.NODE_ENV === "development") {
      console.log("[Google Sheets] Actual webhook URL:", webhookUrl);
      console.log("[Google Sheets] Sending payload:", {
        ...payload,
        secret: webhookSecret ? "[HIDDEN]" : "[MISSING]",
      });
    }

    const sheetResponse = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      redirect: "follow",
    });

    console.log(
      "[Google Sheets] HTTP status:",
      sheetResponse.status
    );

    // Read the actual response from Google.
    const responseText = await sheetResponse.text();

    if (process.env.NODE_ENV === "development") {
      console.log(
        "[Google Sheets] Raw response:",
        responseText
      );
    }

    if (!sheetResponse.ok) {
      throw new Error(
        `Google Sheets HTTP error: ${sheetResponse.status}`
      );
    }

    const parsedResult: unknown = JSON.parse(responseText);
    const result =
      typeof parsedResult === "object" && parsedResult !== null
        ? parsedResult as { success?: unknown; error?: unknown }
        : {};

    console.log(
      "[Google Sheets] Insertion success:",
      result.success
    );

    if (result.success !== true) {
      console.error(
        "[Google Sheets] Insertion failed:",
        result.error
      );
    } else {
      console.log(
        "[Google Sheets] Record inserted successfully."
      );
    }

  } catch (error) {
    console.error("[Google Sheets] Exception:", error);
  }
}

    if (!resendApiKey) {
      console.error("RESEND_API_KEY is not configured.");
    } else {
      const resend = new Resend(resendApiKey);
      const eventDetails = [
        body.eventType && `<p><strong>Event type:</strong> ${body.eventType}</p>`,
        body.eventDate && `<p><strong>Event date:</strong> ${body.eventDate}</p>`,
        body.guests && `<p><strong>Guests:</strong> ${body.guests}</p>`,
        body.suburb && `<p><strong>Venue suburb:</strong> ${body.suburb}</p>`,
        body.budget && `<p><strong>Budget:</strong> $${body.budget}</p>`,
        body.inspiration && `<p><strong>Inspired by:</strong> ${body.inspiration}</p>`,
      ].filter(Boolean).join("");

      await Promise.all([
        resend.emails.send({
          from: "U Events <onboarding@resend.dev>",
          to: body.email,
          replyTo: adminEmail,
          subject: "We received your event enquiry",
          html: `
            <div style="font-family:Arial,sans-serif;line-height:1.6;color:#333">
              <h1 style="color:#111">Thank you, ${body.name}</h1>
              <p>We have received your enquiry and will reply as soon as possible.</p>
              ${eventDetails}
              ${body.message ? `<p><strong>Your message:</strong><br/>${body.message}</p>` : ""}
              <p>Warm regards,<br/>U Events</p>
            </div>
          `,
        }),
        resend.emails.send({
          from: "U Events Enquiries <onboarding@resend.dev>",
          to: adminEmail,
          replyTo: body.email,
          subject: `New event enquiry from ${body.name}`,
          html: `
            <div style="font-family:Arial,sans-serif;line-height:1.6;color:#333">
              <h2>New event enquiry</h2>
              <p><strong>Name:</strong> ${body.name}</p>
              <p><strong>Email:</strong> ${body.email}</p>
              ${body.phone ? `<p><strong>Phone:</strong> ${body.phone}</p>` : ""}
              ${eventDetails}
              ${body.message ? `<p><strong>Message:</strong><br/>${body.message}</p>` : ""}
              <p><small>Submitted: ${submittedAt}</small></p>
            </div>
          `,
        }),
      ]);
    }

    if (!webhookUrl && !resendApiKey) {
      return NextResponse.json(
        { success: false, error: "Email and Google Sheet integrations are not configured." },
        { status: 503 },
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact submission failed:", error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "We could not send your enquiry.",
      },
      { status: 500 },
    );
  }
}
