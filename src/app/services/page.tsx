import type { Metadata } from "next";
import Link from "next/link";
import { Badge, Button, Card, Section } from "@/components/ui";
import { servicesContent } from "@/content/site";

const { overview, details } = servicesContent;

export const metadata: Metadata = {
  title: overview.metadata.title,
  description: overview.metadata.description,
  openGraph: {
    title: overview.metadata.title,
    description: overview.metadata.description,
  },
};

export default function ServicesPage() {
  const { websites } = details;
  const mobileApps = details["mobile-apps"];
  const { automation } = details;

  return (
    <>
      <Section spacing="lg">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-5 lg:col-span-7">
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {overview.heading}
            </h1>
            <p className="text-lg leading-relaxed text-muted">{overview.intro}</p>
            <div className="pt-2">
              <Button href={overview.primaryCta.href} size="lg">
                {overview.primaryCta.label}
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[10/9] overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/art/scene-services.svg"
                alt="NodNul services workbench illustration"
                className="h-full w-full object-cover object-right"
              />
            </div>
          </div>
        </div>
      </Section>

      <Section surface="muted" spacing="md">
        <div className="space-y-6">
          <Card className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                  {websites.title}
                </h2>
                <Badge variant={websites.badgeVariant}>{websites.badge}</Badge>
              </div>
              <Link
                href={websites.href}
                className="text-sm font-medium text-primary transition-colors hover:text-primary-hover"
              >
                {websites.title} →
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wide text-subtle">
                  Who it&apos;s for
                </p>
                <p className="text-sm text-foreground">{websites.whoItIsFor}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wide text-subtle">
                  Stack
                </p>
                <p className="text-sm text-foreground">{websites.stack}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wide text-subtle">
                  Typical delivery
                </p>
                <p className="text-sm text-foreground">{websites.delivery}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wide text-subtle">
                  Pricing
                </p>
                <p className="text-sm text-foreground">{websites.pricing}</p>
              </div>
            </div>

            <div className="grid gap-4 border-t border-border pt-6 sm:grid-cols-2 lg:grid-cols-4">
              {websites.process.map((step) => (
                <div key={step.step} className="space-y-1.5">
                  <span className="font-mono text-xs font-semibold text-primary">
                    {step.step}
                  </span>
                  <h3 className="text-sm font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-muted">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>

            {/* TODO: Set overview.foundingOffer.discountAmount in src/content/site.ts when ready to publish the founding client offer */}
            {overview.foundingOffer.discountAmount ? (
              <p className="rounded-md border border-primary-border bg-primary-soft px-4 py-3 text-sm text-foreground">
                {overview.foundingOffer.text}
              </p>
            ) : null}

            <div className="flex flex-wrap items-center gap-3">
              <Button href={websites.cta.href}>{websites.cta.label}</Button>
              <Button href={websites.href} variant="outline">
                Details
              </Button>
            </div>
          </Card>

          <div className="grid gap-6 md:grid-cols-2">
            {[mobileApps, automation].map((item) => (
              <Card
                key={item.slug}
                className="flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="text-xl font-semibold tracking-tight text-foreground">
                      <Link
                        href={item.href}
                        className="transition-colors hover:text-primary"
                      >
                        {item.title}
                      </Link>
                    </h2>
                    <Badge variant={item.badgeVariant}>{item.badge}</Badge>
                  </div>
                  <p className="text-sm leading-relaxed text-muted">
                    {item.summary}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <Button href={item.cta.href} variant="outline" size="sm">
                    {item.cta.label}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      {/* TODO: Add shipped client projects to servicesContent.overview.ourWork.items in src/content/site.ts */}
      {overview.ourWork.items.length > 0 ? (
        <Section spacing="md">
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              {overview.ourWork.heading}
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              {overview.ourWork.items.map((work) => (
                <Card key={work.name} className="space-y-3">
                  <h3 className="text-base font-semibold text-foreground">
                    {work.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">
                    {work.summary}
                  </p>
                  {work.href ? (
                    <Button href={work.href} variant="outline" size="sm">
                      View
                    </Button>
                  ) : null}
                </Card>
              ))}
            </div>
          </div>
        </Section>
      ) : null}
    </>
  );
}
