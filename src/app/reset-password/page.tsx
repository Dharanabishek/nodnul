import type { Metadata } from "next";
import { ResetPasswordForm } from "@/components/auth/ResetPasswordForm";
import { Card, Section } from "@/components/ui";
import { authContent } from "@/content/auth";

const { resetPassword } = authContent;

export const metadata: Metadata = {
  title: resetPassword.metadata.title,
  description: resetPassword.metadata.description,
  openGraph: {
    title: resetPassword.metadata.title,
    description: resetPassword.metadata.description,
  },
};

export default function ResetPasswordPage() {
  return (
    <Section spacing="lg">
      <div className="mx-auto max-w-md space-y-6">
        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            {resetPassword.heading}
          </h1>
          <p className="text-sm leading-relaxed text-muted">
            {resetPassword.subheading}
          </p>
        </div>
        <Card>
          <ResetPasswordForm />
        </Card>
      </div>
    </Section>
  );
}
