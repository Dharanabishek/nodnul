"use client";

import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button, Input, Select, Textarea } from "@/components/ui";
import { contactContent } from "@/content/site";

const { form } = contactContent;

type SubmitStatus =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success"; message: string }
  | { state: "error"; message: string };

function resolveInitialTopic(rawTopic: string | null): string {
  if (!rawTopic) return "";
  const match = form.needOptions.find(
    (option) => option.value === rawTopic.toLowerCase()
  );
  return match ? match.value : "";
}

/**
 * Contact form wired to POST /api/contact with `type: "contact"`,
 * `?topic=` preselection, honeypot field, and explicit loading/success/error states.
 */
export function ContactForm() {
  const searchParams = useSearchParams();
  const initialTopic = resolveInitialTopic(searchParams.get("topic"));

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [need, setNeed] = useState(initialTopic);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<SubmitStatus>({ state: "idle" });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus({ state: "submitting" });

    const selectedOption = form.needOptions.find(
      (option) => option.value === need
    );
    const apiNeed = selectedOption?.apiNeed ?? "Other";

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "contact",
          name,
          email,
          need: apiNeed,
          message,
          website,
        }),
      });

      const result = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok || !result.ok) {
        setStatus({
          state: "error",
          message: result.error || form.genericError,
        });
        return;
      }

      setStatus({ state: "success", message: form.successMessage });
      setName("");
      setEmail("");
      setNeed("");
      setMessage("");
      setWebsite("");
    } catch {
      setStatus({ state: "error", message: form.genericError });
    }
  }

  const isSubmitting = status.state === "submitting";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        id="contact-name"
        name="name"
        type="text"
        required
        autoComplete="name"
        label={form.nameLabel}
        placeholder={form.namePlaceholder}
        value={name}
        onChange={(e) => setName(e.target.value)}
        disabled={isSubmitting}
      />

      <Input
        id="contact-email"
        name="email"
        type="email"
        required
        autoComplete="email"
        label={form.emailLabel}
        placeholder={form.emailPlaceholder}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        disabled={isSubmitting}
      />

      <Select
        id="contact-need"
        name="need"
        required
        label={form.needLabel}
        placeholder={form.needPlaceholder}
        options={form.needOptions.map(({ label, value }) => ({ label, value }))}
        value={need}
        onChange={(e) => setNeed(e.target.value)}
        disabled={isSubmitting}
      />

      <Textarea
        id="contact-message"
        name="message"
        required
        rows={5}
        label={form.messageLabel}
        placeholder={form.messagePlaceholder}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        disabled={isSubmitting}
      />

      {/* Honeypot field hidden from human users */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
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
        {isSubmitting ? form.submittingLabel : form.submitLabel}
      </Button>
    </form>
  );
}
