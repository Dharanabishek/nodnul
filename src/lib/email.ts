import { Resend } from "resend";

export interface EmailMessage {
  subject: string;
  text: string;
  replyTo?: string;
}

export interface EmailProvider {
  send(message: EmailMessage): Promise<{ id?: string }>;
}

/**
 * Resend-backed email provider.
 * Swap this implementation with another EmailProvider if you change vendors.
 */
function createResendProvider(): EmailProvider {
  return {
    async send(message) {
      const apiKey = process.env.RESEND_API_KEY;
      const toEmail = process.env.CONTACT_TO_EMAIL;
      const fromEmail =
        process.env.CONTACT_FROM_EMAIL || "Nodnul <onboarding@resend.dev>";

      if (!apiKey || !toEmail) {
        throw new Error(
          "Email service is not configured (missing RESEND_API_KEY or CONTACT_TO_EMAIL)."
        );
      }

      const resend = new Resend(apiKey);
      const { data, error } = await resend.emails.send({
        from: fromEmail,
        to: [toEmail],
        subject: message.subject,
        text: message.text,
        replyTo: message.replyTo,
      });

      if (error) {
        throw new Error(error.message || "Failed to send email via Resend.");
      }

      return { id: data?.id };
    },
  };
}

const defaultProvider: EmailProvider = createResendProvider();

export async function sendNotificationEmail(
  message: EmailMessage,
  provider: EmailProvider = defaultProvider
) {
  return provider.send(message);
}
