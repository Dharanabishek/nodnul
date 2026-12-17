"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Button, Input } from "@/components/ui";
import { authContent } from "@/content/auth";
import { createClient } from "@/lib/supabase/client";

const { forgotPassword } = authContent;

type SubmitStatus =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success"; message: string }
  | { state: "error"; message: string };

/**
 * Password reset request form using Supabase Auth resetPasswordForEmail.
 */
export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<SubmitStatus>({ state: "idle" });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus({ state: "submitting" });

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.resetPasswordForEmail(
        email.trim(),
        {
          redirectTo: `${window.location.origin}/auth/callback?next=/reset-password`,
        }
      );

      if (error) {
        setStatus({ state: "error", message: error.message });
        return;
      }

      setStatus({ state: "success", message: forgotPassword.successMessage });
    } catch (error) {
      setStatus({
        state: "error",
        message:
          error instanceof Error
            ? error.message
            : "Unable to send reset link right now.",
      });
    }
  }

  const isSubmitting = status.state === "submitting";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        id="forgot-email"
        name="email"
        type="email"
        required
        autoComplete="email"
        label={forgotPassword.emailLabel}
        placeholder={forgotPassword.emailPlaceholder}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        disabled={isSubmitting}
      />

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

      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting
          ? forgotPassword.submittingLabel
          : forgotPassword.submitLabel}
      </Button>

      <p className="pt-1 text-center text-sm text-muted">
        <Link
          href="/login"
          className="font-medium text-primary underline underline-offset-4 hover:text-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {forgotPassword.backToLoginLabel}
        </Link>
      </p>
    </form>
  );
}
