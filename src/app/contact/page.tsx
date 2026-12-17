import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import { Button, Card, Section } from "@/components/ui";
import { contactContent } from "@/content/contact";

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

  return (
    <Section spacing="lg">
      <div className="max-w-2xl space-y-4">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {contactContent.heading}
        </h1>
        <p className="text-base leading-relaxed text-muted sm:text-lg">
          {contactContent.subheading}
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <ContactForm />
        </Card>

        <div className="space-y-6">
          <Card variant="muted" className="space-y-5">
            <h2 className="text-lg font-semibold text-foreground">
              {direct.heading}
            </h2>

            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-subtle">
                {direct.emailLabel}
              </p>
              {/* TODO: Replace placeholder email in src/content/contact.ts */}
              <a
                href={`mailto:${direct.email}`}
                className="text-sm font-medium text-primary underline underline-offset-4 hover:text-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {direct.email}
              </a>
            </div>

            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-subtle">
                {direct.phoneLabel}
              </p>
              {/* TODO: Replace placeholder phone number in src/content/contact.ts */}
              <p className="text-sm text-muted">{direct.phone}</p>
            </div>

            <div className="space-y-2 border-t border-border pt-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-subtle">
                {direct.bookingLabel}
              </p>
              <p className="text-sm text-muted">{direct.bookingDescription}</p>
              {/* TODO: Replace placeholder booking link in src/content/contact.ts */}
              <Button href={direct.bookingHref} variant="outline" size="sm">
                {direct.bookingCtaLabel}
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </Section>
  );
}
