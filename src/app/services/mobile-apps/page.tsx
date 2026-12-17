import type { Metadata } from "next";
import Link from "next/link";
import { Badge, Button, Section } from "@/components/ui";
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
      <div className="max-w-2xl space-y-5">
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
    </Section>
  );
}
