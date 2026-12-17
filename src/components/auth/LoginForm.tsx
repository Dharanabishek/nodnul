"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { GoogleOAuthButton } from "@/components/auth/GoogleOAuthButton";
import { PasswordInput } from "@/components/auth/PasswordInput";
import { Button, Input } from "@/components/ui";
import { authContent } from "@/content/auth";
import { createClient } from "@/lib/supabase/client";

const { login } = authContent;

function getSafeNextPath(rawNext: string | null): string {
  if (rawNext && rawNext.startsWith("/") && !rawNext.startsWith("//")) {
    return rawNext;
  }
  return "/dashboard";
}

type SubmitStatus =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "error"; message: string };

/**
 * Login form authenticating via Supabase Auth and redirecting to `/dashboard`
 * (or safe `next` path) once email is verified.
 */
export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = getSafeNextPath(searchParams.get("next"));
  const needsVerifyNotice = searchParams.get("verify") === "1";
  const callbackFailed = searchParams.get("error") === "auth_callback_failed";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [status, setStatus] = useState<SubmitStatus>({ state: "idle" });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus({ state: "submitting" });

    try {
      const supabase = createClient();
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        const isUnconfirmed = error.message
          .toLowerCase()
          .includes("email not confirmed");
        setStatus({
          state: "error",
          message: isUnconfirmed ? login.unverifiedError : error.message,
        });
        return;
      }

      if (!data.user?.email_confirmed_at) {
        await supabase.auth.signOut();
        setStatus({ state: "error", message: login.unverifiedError });
        return;
      }

      router.push(nextPath);
      router.refresh();
    } catch (error) {
      setStatus({
        state: "error",
        message:
          error instanceof Error ? error.message : "Unable to log in right now.",
      });
    }
  }

  const isSubmitting = status.state === "submitting";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {needsVerifyNotice && status.state === "idle" ? (
        <p
          role="status"
          className="rounded-md border border-primary-border bg-primary-soft px-3 py-2 text-sm font-medium text-primary"
        >
          {login.verifyNotice}
        </p>
      ) : null}

      {callbackFailed && status.state === "idle" ? (
        <p
          role="alert"
          className="rounded-md border border-danger-border bg-danger-soft px-3 py-2 text-sm font-medium text-danger"
        >
          {login.callbackError}
        </p>
      ) : null}

      <Input
        id="login-email"
        name="email"
        type="email"
        required
        autoComplete="email"
        label={login.emailLabel}
        placeholder={login.emailPlaceholder}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        disabled={isSubmitting}
      />

      <div className="space-y-2">
        <PasswordInput
          id="login-password"
          name="password"
          required
          autoComplete="current-password"
          label={login.passwordLabel}
          placeholder={login.passwordPlaceholder}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={isSubmitting}
        />
        <div className="flex items-center justify-between gap-2 pt-0.5">
          <label
            htmlFor="login-remember-me"
            className="inline-flex cursor-pointer items-center gap-2 text-xs text-muted select-none"
          >
            <input
              id="login-remember-me"
              name="rememberMe"
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              disabled={isSubmitting}
              className="h-3.5 w-3.5 rounded border-border-strong accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            />
            <span>{login.rememberMeLabel}</span>
          </label>
          <Link
            href="/forgot-password"
            className="text-xs font-medium text-muted underline underline-offset-4 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {login.forgotPasswordLabel}
          </Link>
        </div>
      </div>

      {status.state === "error" ? (
        <p
          role="alert"
          className="rounded-md border border-danger-border bg-danger-soft px-3 py-2 text-sm font-medium text-danger"
        >
          {status.message}
        </p>
      ) : null}

      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? login.submittingLabel : login.submitLabel}
      </Button>

      <GoogleOAuthButton
        dividerLabel={login.oauthDivider}
        buttonLabel={login.googleButtonLabel}
        nextPath={nextPath}
        disabled={isSubmitting}
        onError={(message) => setStatus({ state: "error", message })}
      />

      <p className="pt-2 text-center text-sm text-muted">
        {login.noAccountText}{" "}
        <Link
          href="/signup"
          className="font-medium text-primary underline underline-offset-4 hover:text-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {login.signupLinkLabel}
        </Link>
      </p>
    </form>
  );
}
