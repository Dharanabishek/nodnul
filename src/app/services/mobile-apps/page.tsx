import type { Metadata } from "next";
import Link from "next/link";
import { Badge, Button, Card, Section } from "@/components/ui";
import { servicesContent } from "@/content/site";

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
          <p className="text-lg leading-relaxed text-muted">{service.summary}</p>
          <div className="pt-2">
            <Button href={service.cta.href} size="lg">
              {service.cta.label}
            </Button>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-5">
          <Card className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">
              {service.whatToInclude.heading}
            </h2>
            <ul className="space-y-2 text-sm leading-relaxed text-muted">
              {service.whatToInclude.items.map((item) => (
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

          <Card variant="muted" className="space-y-2">
            <h2 className="text-base font-semibold text-foreground">
              {service.howWeRespond.heading}
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              {service.howWeRespond.body}
            </p>
          </Card>
        </div>
      </div>
    </Section>
  );
}
