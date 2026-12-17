import type { Metadata } from "next";
import { Badge, Button, Card, Section } from "@/components/ui";
import { servicesContent, type ServiceDetail } from "@/content/services";

export const metadata: Metadata = {
  title: servicesContent.overview.metadata.title,
  description: servicesContent.overview.metadata.description,
  openGraph: {
    title: servicesContent.overview.metadata.title,
    description: servicesContent.overview.metadata.description,
  },
};

const SERVICE_LIST: readonly ServiceDetail[] = [
  servicesContent.details.websites,
  servicesContent.details["mobile-apps"],
  servicesContent.details.automation,
];

export default function ServicesPage() {
  const { overview } = servicesContent;

  return (
    <>
      <Section spacing="lg">
        <div className="max-w-3xl space-y-5">
          <Badge>{overview.badge}</Badge>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {overview.heading}
          </h1>
          <p className="text-lg leading-relaxed text-muted">{overview.description}</p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {SERVICE_LIST.map((service) => (
            <Card key={service.slug} className="flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <Badge variant="neutral">{service.badge}</Badge>
                <h2 className="text-xl font-semibold tracking-tight text-foreground">
                  {service.title}
                </h2>
                <p className="text-sm leading-relaxed text-muted">{service.shortDescription}</p>
              </div>
              <div>
                <Button href={service.href} variant="outline" size="sm">
                  {overview.cardCtaLabel}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section surface="muted" spacing="md">
        <div className="space-y-8">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            {overview.principles.heading}
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {overview.principles.items.map((item) => (
              <Card key={item.title} className="space-y-2">
                <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      <Section spacing="md">
        <Card variant="muted" className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="max-w-xl space-y-2">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              {overview.cta.heading}
            </h2>
            <p className="text-sm leading-relaxed text-muted">{overview.cta.description}</p>
          </div>
          <Button href={overview.cta.primaryHref} size="lg" className="shrink-0">
            {overview.cta.primaryLabel}
          </Button>
        </Card>
      </Section>
    </>
  );
}
