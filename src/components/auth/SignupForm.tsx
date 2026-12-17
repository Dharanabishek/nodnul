"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { GoogleOAuthButton } from "@/components/auth/GoogleOAuthButton";
import { PasswordInput } from "@/components/auth/PasswordInput";
import { Button, Input } from "@/components/ui";
import { authContent } from "@/content/auth";
import { createClient } from "@/lib/supabase/client";

const { signup } = authContent;

type SubmitStatus =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success"; message: string }
  | { state: "error"; message: string };

/**
 * Signup form registering a new Nodnul account via Supabase Auth
 * and prompting the user to verify their email address.
 */
export function SignupForm() {
  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [status, setStatus] = useState<SubmitStatus>({ state: "idle" });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (password.length < 8) {
      setStatus({ state: "error", message: signup.minLengthError });
      return;
    }

    if (password !== confirmPassword) {
      setStatus({ state: "error", message: signup.mismatchError });
      return;
    }

    setStatus({ state: "submitting" });

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            full_name: fullName.trim(),
            company: company.trim() || null,
          },
          emailRedirectTo: `${window.location.origin}/auth/callback?next=/dashboard`,
        },
      });

      if (error) {
        setStatus({ state: "error", message: error.message });
        return;
      }

      setStatus({ state: "success", message: signup.successMessage });
      setPassword("");
      setConfirmPassword("");
    } catch (error) {
      setStatus({
        state: "error",
        message:
          error instanceof Error
            ? error.message
            : "Unable to create account right now.",
      });
    }
  }

  const isSubmitting = status.state === "submitting";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        id="signup-full-name"
        name="fullName"
        type="text"
        required
        autoComplete="name"
        label={signup.fullNameLabel}
        placeholder={signup.fullNamePlaceholder}
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
        disabled={isSubmitting}
      />

      <Input
        id="signup-company"
        name="company"
        type="text"
        autoComplete="organization"
        label={signup.companyLabel}
        placeholder={signup.companyPlaceholder}
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        disabled={isSubmitting}
      />

      <Input
        id="signup-email"
        name="email"
        type="email"
        required
        autoComplete="email"
        label={signup.emailLabel}
        placeholder={signup.emailPlaceholder}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        disabled={isSubmitting}
      />

      <PasswordInput
        id="signup-password"
        name="password"
        required
        minLength={8}
        autoComplete="new-password"
        label={signup.passwordLabel}
        placeholder={signup.passwordPlaceholder}
        hint={signup.passwordHint}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        disabled={isSubmitting}
      />

      <PasswordInput
        id="signup-confirm-password"
        name="confirmPassword"
        required
        minLength={8}
        autoComplete="new-password"
        label={signup.confirmPasswordLabel}
        placeholder={signup.confirmPasswordPlaceholder}
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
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
        {isSubmitting ? signup.submittingLabel : signup.submitLabel}
      </Button>

      <GoogleOAuthButton
        dividerLabel={signup.oauthDivider}
        buttonLabel={signup.googleButtonLabel}
        disabled={isSubmitting}
        onError={(message) => setStatus({ state: "error", message })}
      />

      <p className="pt-2 text-center text-sm text-muted">
        {signup.alreadyHaveAccount}{" "}
        <Link
          href="/login"
          className="font-medium text-primary underline underline-offset-4 hover:text-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {signup.loginLinkLabel}
        </Link>
      </p>
    </form>
  );
}
