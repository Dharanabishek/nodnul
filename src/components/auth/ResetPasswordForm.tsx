"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Button, Input } from "@/components/ui";
import { authContent } from "@/content/auth";
import { createClient } from "@/lib/supabase/client";

const { resetPassword } = authContent;

type SubmitStatus =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success"; message: string }
  | { state: "error"; message: string };

/**
 * Form to update the signed-in user's password after following a reset link.
 */
export function ResetPasswordForm() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [status, setStatus] = useState<SubmitStatus>({ state: "idle" });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (password.length < 8) {
      setStatus({ state: "error", message: resetPassword.minLengthError });
      return;
    }

    if (password !== confirmPassword) {
      setStatus({ state: "error", message: resetPassword.mismatchError });
      return;
    }

    setStatus({ state: "submitting" });

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.updateUser({ password });

      if (error) {
        setStatus({ state: "error", message: error.message });
        return;
      }

      setStatus({ state: "success", message: resetPassword.successMessage });
      setPassword("");
      setConfirmPassword("");
    } catch (error) {
      setStatus({
        state: "error",
        message:
          error instanceof Error
            ? error.message
            : "Unable to update password right now.",
      });
    }
  }

  const isSubmitting = status.state === "submitting";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        id="reset-password"
        name="password"
        type="password"
        required
        minLength={8}
        autoComplete="new-password"
        label={resetPassword.passwordLabel}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        disabled={isSubmitting}
      />

      <Input
        id="reset-confirm-password"
        name="confirmPassword"
        type="password"
        required
        minLength={8}
        autoComplete="new-password"
        label={resetPassword.confirmPasswordLabel}
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        disabled={isSubmitting}
      />

      {status.state === "success" ? (
        <div
          role="status"
          className="space-y-2 rounded-md border border-primary-border bg-primary-soft px-3 py-2 text-sm font-medium text-primary"
        >
          <p>{status.message}</p>
          <Link
            href="/dashboard"
            className="inline-block underline underline-offset-4 hover:text-primary-hover"
          >
            {resetPassword.dashboardLinkLabel}
          </Link>
        </div>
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
        {isSubmitting ? resetPassword.submittingLabel : resetPassword.submitLabel}
      </Button>
    </form>
  );
}
