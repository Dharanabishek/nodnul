import type { Metadata } from "next";
import Link from "next/link";
import { Badge, Button, Card, Section } from "@/components/ui";
import { servicesContent } from "@/content/site";

const service = servicesContent.details.websites;
const { shared } = servicesContent;

export const metadata: Metadata = {
  title: service.metadata.title,
  description: service.metadata.description,
  openGraph: {
    title: service.metadata.title,
    description: service.metadata.description,
  },
};

export default function WebsitesServicePage() {
  return (
    <>
      <Section spacing="lg">
        <div className="max-w-3xl space-y-5">
          <Link
            href={shared.backToServicesHref}
            className="inline-block text-sm font-medium text-muted transition-colors hover:text-foreground"
          >
            {shared.backToServicesLabel}
          </Link>
          <div>
            <Badge variant={service.badgeVariant}>{service.badge}</Badge>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {service.title}
          </h1>
          <p className="text-lg leading-relaxed text-muted">
            {service.whoItIsFor}
          </p>
          <div className="pt-2">
            <Button href={service.cta.href} size="lg">
              {service.cta.label}
            </Button>
          </div>
        </div>
      </Section>

      <Section surface="muted" spacing="md">
        <div className="grid gap-6 sm:grid-cols-3">
          <Card className="space-y-1.5">
            <h2 className="text-xs font-semibold uppercase tracking-wide text-subtle">
              Stack
            </h2>
            <p className="text-sm font-medium text-foreground">{service.stack}</p>
          </Card>
          <Card className="space-y-1.5">
            <h2 className="text-xs font-semibold uppercase tracking-wide text-subtle">
              Typical delivery
            </h2>
            <p className="text-sm font-medium text-foreground">
              {service.delivery}
            </p>
          </Card>
          <Card className="space-y-1.5">
            <h2 className="text-xs font-semibold uppercase tracking-wide text-subtle">
              Pricing
            </h2>
            <p className="text-sm font-medium text-foreground">
              {service.pricing}
            </p>
          </Card>
        </div>
      </Section>

      <Section spacing="md">
        <div className="space-y-8">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            Process
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.process.map((step) => (
              <Card key={step.step} variant="muted" className="space-y-2.5">
                <span className="font-mono text-xs font-semibold text-primary">
                  {step.step}
                </span>
                <h3 className="text-base font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  {step.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
