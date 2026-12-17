import { NextResponse } from "next/server";
import { z } from "zod";
import { sendNotificationEmail } from "@/lib/email";
import { checkRateLimit } from "@/lib/rate-limit";
import { createAdminClient } from "@/lib/supabase/server";

const NEED_OPTIONS = [
  "Product demo",
  "Website",
  "Mobile app",
  "Automation",
  "Other",
] as const;

const contactPayloadSchema = z.object({
  type: z.literal("contact"),
  name: z.string().trim().min(1, "Please enter your name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(200),
  need: z.enum(NEED_OPTIONS, {
    message: "Please select what you need.",
  }),
  message: z
    .string()
    .trim()
    .min(5, "Please share a short message (at least 5 characters).")
    .max(4000),
  website: z.string().optional(),
});

const waitlistPayloadSchema = z.object({
  type: z.literal("waitlist"),
  email: z.string().trim().email("Please enter a valid email address.").max(200),
  consent: z.boolean().default(true),
  product: z.string().trim().min(1).max(60).default("reache"),
  website: z.string().optional(),
});

const requestSchema = z.discriminatedUnion("type", [
  contactPayloadSchema,
  waitlistPayloadSchema,
]);

function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      {
        ok: false,
        error: firstIssue?.message || "Please check your form inputs.",
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Honeypot check: silently accept bot submissions without sending email
  if (data.website && data.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const clientIp = getClientIp(request);
  const rateLimit = checkRateLimit(`${data.type}:${clientIp}`, {
    limit: 5,
    windowMs: 10 * 60 * 1000,
  });

  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many submissions. Please wait a few minutes and try again.",
      },
      { status: 429 }
    );
  }

  const notify = async (message: {
    subject: string;
    text: string;
    replyTo?: string;
  }) => {
    if (!process.env.RESEND_API_KEY || !process.env.CONTACT_TO_EMAIL) {
      console.warn(
        "Skipping notification email: RESEND_API_KEY or CONTACT_TO_EMAIL is not configured."
      );
      return;
    }

    try {
      await sendNotificationEmail(message);
    } catch (emailError) {
      console.error("Notification email failed after DB insert:", emailError);
    }
  };

  try {
    const supabase = createAdminClient();

    if (data.type === "waitlist") {
      const { error: insertError } = await supabase
        .from("waitlist_signups")
        .insert({
          email: data.email,
          product: data.product,
          consent: data.consent,
        });

      if (insertError) {
        if (insertError.code === "23505") {
          return NextResponse.json({
            ok: true,
            message: "You're already on the waitlist.",
          });
        }
        throw insertError;
      }

      await notify({
        subject: `[Reache Waitlist] ${data.email}`,
        text: `New Reache waitlist signup:\n\nEmail: ${data.email}\nProduct: ${data.product}\nConsent: ${data.consent ? "yes" : "no"}\n`,
        replyTo: data.email,
      });
    } else {
      const { error: insertError } = await supabase
        .from("contact_messages")
        .insert({
          name: data.name,
          email: data.email,
          topic: data.need,
          message: data.message,
        });

      if (insertError) {
        throw insertError;
      }

      await notify({
        subject: `[Nodnul Contact] ${data.need} — ${data.name}`,
        text: [
          `New contact form submission:`,
          ``,
          `Name: ${data.name}`,
          `Email: ${data.email}`,
          `What do you need?: ${data.need}`,
          ``,
          `Message:`,
          data.message,
        ].join("\n"),
        replyTo: data.email,
      });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      {
        ok: false,
        error:
          "Unable to send your message right now. Please email us directly instead.",
      },
      { status: 500 }
    );
  }
}
