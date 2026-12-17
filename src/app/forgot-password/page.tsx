import type { Metadata } from "next";
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";
import { Card, Section } from "@/components/ui";
import { authContent } from "@/content/auth";

const { forgotPassword } = authContent;

export const metadata: Metadata = {
  title: forgotPassword.metadata.title,
  description: forgotPassword.metadata.description,
  openGraph: {
    title: forgotPassword.metadata.title,
    description: forgotPassword.metadata.description,
  },
};

export default function ForgotPasswordPage() {
  return (
    <Section spacing="lg">
      <div className="mx-auto max-w-md space-y-6">
        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            {forgotPassword.heading}
          </h1>
          <p className="text-sm leading-relaxed text-muted">
            {forgotPassword.subheading}
          </p>
        </div>
        <Card>
          <ForgotPasswordForm />
        </Card>
      </div>
    </Section>
  );
}
