import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthPageShell } from "@/components/auth/AuthPageShell";
import { LoginForm } from "@/components/auth/LoginForm";
import { authContent } from "@/content/auth";

const { login } = authContent;

export const metadata: Metadata = {
  title: login.metadata.title,
  description: login.metadata.description,
  openGraph: {
    title: login.metadata.title,
    description: login.metadata.description,
  },
};

export default function LoginPage() {
  return (
    <AuthPageShell heading={login.heading} subheading={login.subheading}>
      <Suspense fallback={<div className="h-48" aria-hidden="true" />}>
        <LoginForm />
      </Suspense>
    </AuthPageShell>
  );
}
