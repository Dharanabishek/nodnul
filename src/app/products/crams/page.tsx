import type { Metadata } from "next";
import { Badge, Button, Card, Section } from "@/components/ui";
import { productsContent } from "@/content/site";

const { crams } = productsContent;

export const metadata: Metadata = {
  title: crams.metadata.title,
  description: crams.metadata.description,
  openGraph: {
    title: crams.metadata.title,
    description: crams.metadata.description,
  },
};

export default function CramsPage() {
  return (
    <>
      <Section spacing="lg">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-5 lg:col-span-7">
            <Badge variant="primary">{crams.badge}</Badge>
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {crams.heading}
            </h1>
            <p className="text-lg leading-relaxed text-muted sm:text-xl">
              {crams.tagline}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button href={crams.primaryCta.href}>{crams.primaryCta.label}</Button>
              <Button href={crams.links.demo.href} variant="outline">
                {crams.links.demo.label}
              </Button>
              <Button href={crams.links.login.href} variant="ghost">
                {crams.links.login.label}
              </Button>
            </div>
            <p className="text-xs text-subtle">{crams.links.demoNote}</p>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[10/9] overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/art/scene-crams.svg"
                alt="CRAMS channel tracking overview illustration"
                className="h-full w-full object-cover object-right"
              />
            </div>
          </div>
        </div>
      </Section>

      <Section surface="muted" spacing="md">
        <div className="max-w-3xl space-y-3">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">
            {crams.problem.heading}
          </h2>
          <p className="text-base leading-relaxed text-muted">
            {crams.problem.body}
          </p>
        </div>
      </Section>

      <Section spacing="lg">
        <div className="space-y-8">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">
            {crams.howItWorks.heading}
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {crams.howItWorks.steps.map((item) => (
              <Card key={item.step} className="space-y-2">
                <span className="font-mono text-xs font-semibold text-primary">
                  {item.step}
                </span>
                <h3 className="text-lg font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      <Section surface="muted" spacing="md">
        <div className="grid gap-6 md:grid-cols-3">
          <Card className="space-y-4 md:col-span-2">
            <h2 className="text-xl font-semibold tracking-tight text-foreground">
              {crams.whatYouCanDoToday.heading}
            </h2>
            <ul className="space-y-2.5 text-sm leading-relaxed text-foreground">
              {crams.whatYouCanDoToday.items.map((item) => (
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

          <Card variant="muted" className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight text-foreground">
              {crams.notAvailableYet.heading}
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              {crams.notAvailableYet.body}
            </p>
            <p className="text-sm leading-relaxed text-muted">
              {crams.notAvailableYet.workflowNote}
            </p>
          </Card>
        </div>
      </Section>

      {/* TODO: Render screenshot gallery when image files are added to /public/screenshots and crams.screenshots in src/content/site.ts */}

      <Section spacing="lg">
        <div className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              {crams.pricing.heading}
            </h2>
            <p className="text-sm text-muted">{crams.pricing.subtitle}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {crams.pricing.plans.map((plan) => (
              <Card key={plan.name} className="flex flex-col justify-between space-y-3">
                <div className="space-y-1.5">
                  <h3 className="text-base font-semibold text-foreground">
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline gap-2">
                    <p className="text-2xl font-bold tracking-tight text-foreground">
                      {plan.price}
                    </p>
                    <span className="text-xs font-medium text-muted">
                      ({plan.usdApprox})
                    </span>
                  </div>
                  {plan.period ? (
                    <p className="text-xs text-subtle">{plan.period}</p>
                  ) : null}
                </div>
                <p className="border-t border-border pt-3 text-sm leading-relaxed text-muted">
                  {plan.summary}
                </p>
              </Card>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Button href={crams.pricing.cta.href} variant="outline">
              {crams.pricing.cta.label}
            </Button>
            <p className="text-xs text-subtle">{crams.pricing.note}</p>
          </div>
        </div>
      </Section>

      <Section surface="muted" spacing="md">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="space-y-1.5">
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              {crams.closingCta.heading}
            </h2>
            <p className="text-sm text-muted">{crams.closingCta.subheading}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button href={crams.primaryCta.href}>{crams.primaryCta.label}</Button>
            <Button href={crams.links.demo.href} variant="outline">
              {crams.links.demo.label}
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
