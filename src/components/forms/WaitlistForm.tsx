"use client";

import { useState, type FormEvent } from "react";
import { Button, Input } from "@/components/ui";
import { contactContent } from "@/content/contact";
import { productsContent } from "@/content/products";

const { waitlist } = productsContent.reache;
const { waitlistForm } = contactContent;

type SubmitStatus =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success"; message: string }
  | { state: "error"; message: string };

/**
 * Email-only waitlist form wired to POST /api/contact with `type: "waitlist"`,
 * honeypot field, and explicit loading/success/error states.
 */
export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<SubmitStatus>({ state: "idle" });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus({ state: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "waitlist",
          email,
          consent,
          product: "reache",
          website,
        }),
      });

      const result = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !result.ok) {
        setStatus({
          state: "error",
          message: result.error || waitlistForm.genericError,
        });
        return;
      }

      setStatus({
        state: "success",
        message: result.message || waitlistForm.successMessage,
      });
      setEmail("");
      setConsent(false);
      setWebsite("");
    } catch {
      setStatus({ state: "error", message: waitlistForm.genericError });
    }
  }

  const isSubmitting = status.state === "submitting";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        id="reache-waitlist-email"
        name="email"
        type="email"
        required
        autoComplete="email"
        label={waitlist.emailLabel}
        placeholder={waitlist.emailPlaceholder}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        disabled={isSubmitting}
      />

      <label className="flex items-start gap-2.5 text-sm text-muted">
        <input
          type="checkbox"
          required
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          disabled={isSubmitting}
          className="mt-0.5 h-4 w-4 rounded border-border-strong text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        />
        <span>
          I agree to receive early-access updates about Reache (you can unsubscribe
          anytime).
        </span>
      </label>

      {/* Honeypot field hidden from human users */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="waitlist-website">Website</label>
        <input
          id="waitlist-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {status.state === "success" ? (
        <p
          role="status"
          className="rounded-md border border-primary-border bg-primary-soft px-3 py-2 text-sm font-medium text-primary"
        >
          {status.message}
        </p>
      ) : null}

      {status.state === "error" ? (
        <p
          role="alert"
          className="rounded-md border border-danger-border bg-danger-soft px-3 py-2 text-sm font-medium text-danger"
        >
          {status.message}
        </p>
      ) : null}

      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? waitlistForm.submittingLabel : waitlist.submitLabel}
      </Button>
    </form>
  );
}
