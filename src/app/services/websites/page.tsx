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
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-5 lg:col-span-7">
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

          <Card variant="muted" className="space-y-4 lg:col-span-5">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wide text-subtle">
                Stack
              </p>
              <p className="text-sm font-medium text-foreground">{service.stack}</p>
            </div>
            <div className="space-y-1 border-t border-border pt-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-subtle">
                Typical delivery
              </p>
              <p className="text-sm font-medium text-foreground">
                {service.delivery}
              </p>
            </div>
            <div className="space-y-1 border-t border-border pt-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-subtle">
                Pricing
              </p>
              <p className="text-sm font-medium text-foreground">
                {service.pricing}
              </p>
            </div>
          </Card>
        </div>
      </Section>

      <Section surface="muted" spacing="md">
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="space-y-4 lg:col-span-2">
            <h2 className="text-xl font-semibold tracking-tight text-foreground">
              {service.whatYouGet.heading}
            </h2>
            <ul className="space-y-2.5 text-sm leading-relaxed text-foreground">
              {service.whatYouGet.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="space-y-5">
            <div className="space-y-2.5">
              <h2 className="text-base font-semibold text-foreground">
                {service.fit.goodFitTitle}
              </h2>
              <ul className="space-y-1.5 text-sm leading-relaxed text-muted">
                {service.fit.goodFitItems.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-primary" aria-hidden="true">+</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-2.5 border-t border-border pt-4">
              <h2 className="text-base font-semibold text-foreground">
                {service.fit.notFitTitle}
              </h2>
              <ul className="space-y-1.5 text-sm leading-relaxed text-muted">
                {service.fit.notFitItems.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-subtle" aria-hidden="true">-</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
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
