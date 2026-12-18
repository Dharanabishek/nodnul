import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/forms/ContactForm";
import { Button, Card, Section } from "@/components/ui";
import { contactContent } from "@/content/site";

export const metadata: Metadata = {
  title: contactContent.metadata.title,
  description: contactContent.metadata.description,
  openGraph: {
    title: contactContent.metadata.title,
    description: contactContent.metadata.description,
  },
};

export default function ContactPage() {
  const { direct } = contactContent;
  const hasEmail = direct.email.trim().length > 0;
  const hasPhone = direct.phone.trim().length > 0;
  const hasBooking = direct.bookingHref.trim().length > 0;
  const hasDirectDetails = hasEmail || hasPhone || hasBooking;

  return (
    <Section spacing="lg">
      <div className="grid gap-8 lg:grid-cols-3 lg:items-start">
        <div className="space-y-8 lg:col-span-2">
          <div className="space-y-3">
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {contactContent.heading}
            </h1>
            <p className="text-base leading-relaxed text-muted sm:text-lg">
              {contactContent.subheading}
            </p>
          </div>

          <Card>
            <Suspense fallback={<div className="h-64" aria-hidden="true" />}>
              <ContactForm />
            </Suspense>
          </Card>
        </div>

        {hasDirectDetails ? (
          <div className="space-y-6">
            <Card variant="muted" className="space-y-5">
              <h2 className="text-lg font-semibold text-foreground">
                {direct.heading}
              </h2>

              {hasEmail ? (
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-subtle">
                    {direct.emailLabel}
                  </p>
                  <a
                    href={`mailto:${direct.email}`}
                    className="text-sm font-medium text-primary underline underline-offset-4 hover:text-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    {direct.email}
                  </a>
                </div>
              ) : null}

              {hasPhone ? (
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-subtle">
                    {direct.phoneLabel}
                  </p>
                  <p className="text-sm text-muted">{direct.phone}</p>
                </div>
              ) : null}

              {hasBooking ? (
                <div className="space-y-2 border-t border-border pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-subtle">
                    {direct.bookingLabel}
                  </p>
                  <p className="text-sm text-muted">
                    {direct.bookingDescription}
                  </p>
                  <Button href={direct.bookingHref} variant="outline" size="sm">
                    {direct.bookingCtaLabel}
                  </Button>
                </div>
              ) : null}
            </Card>
          </div>
        ) : null}
      </div>
    </Section>
  );
}
