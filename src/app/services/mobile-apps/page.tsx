import type { Metadata } from "next";
import Link from "next/link";
import { Badge, Button, Card, Section } from "@/components/ui";
import { servicesContent } from "@/content/services";

const service = servicesContent.details["mobile-apps"];
const { shared } = servicesContent;

export const metadata: Metadata = {
  title: service.metadata.title,
  description: service.metadata.description,
  openGraph: {
    title: service.metadata.title,
    description: service.metadata.description,
  },
};

export default function MobileAppsServicePage() {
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
            <Badge>{service.badge}</Badge>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {service.title}
          </h1>
          <p className="text-lg leading-relaxed text-muted">{service.intro}</p>
          <div className="pt-2">
            <Button href={service.cta.buttonHref} size="lg">
              {service.cta.buttonLabel}
            </Button>
          </div>
        </div>
      </Section>

      <Section surface="muted" spacing="md">
        <div className="grid gap-8 md:grid-cols-2">
          <Card className="space-y-4">
            <h2 className="text-xl font-semibold tracking-tight text-foreground">
              {service.whoItsFor.heading}
            </h2>
            <p className="text-sm leading-relaxed text-muted">{service.whoItsFor.summary}</p>
            <ul className="space-y-2.5 text-sm leading-relaxed text-foreground">
              {service.whoItsFor.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="space-y-4">
            <h2 className="text-xl font-semibold tracking-tight text-foreground">
              {service.whatWeDeliver.heading}
            </h2>
            <p className="text-sm leading-relaxed text-muted">{service.whatWeDeliver.summary}</p>
            <ul className="space-y-2.5 text-sm leading-relaxed text-foreground">
              {service.whatWeDeliver.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </Section>

      <Section spacing="md">
        <div className="space-y-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              {service.process.heading}
            </h2>
            <p className="text-sm leading-relaxed text-muted">{service.process.summary}</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.process.steps.map((step) => (
              <Card key={step.stepNumber} variant="muted" className="space-y-2.5">
                <span className="font-mono text-xs font-semibold text-primary">
                  {step.stepNumber}
                </span>
                <h3 className="text-base font-semibold text-foreground">{step.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{step.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      <Section surface="muted" spacing="md">
        <Card className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="max-w-xl space-y-2">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              {service.cta.heading}
            </h2>
            <p className="text-sm leading-relaxed text-muted">{service.cta.description}</p>
          </div>
          <Button href={service.cta.buttonHref} size="lg" className="shrink-0">
            {service.cta.buttonLabel}
          </Button>
        </Card>
      </Section>
    </>
  );
}
