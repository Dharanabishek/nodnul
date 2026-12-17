import type { Metadata } from "next";
import { AuthPageShell } from "@/components/auth/AuthPageShell";
import { SignupForm } from "@/components/auth/SignupForm";
import { authContent } from "@/content/auth";

const { signup } = authContent;

export const metadata: Metadata = {
  title: signup.metadata.title,
  description: signup.metadata.description,
  openGraph: {
    title: signup.metadata.title,
    description: signup.metadata.description,
  },
};

export default function SignupPage() {
  return (
    <AuthPageShell heading={signup.heading} subheading={signup.subheading}>
      <SignupForm />
    </AuthPageShell>
  );
}
