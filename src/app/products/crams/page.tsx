import type { Metadata } from "next";
import { Badge, Button, Card, Section } from "@/components/ui";
import { productsContent } from "@/content/products";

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
        <div className="max-w-3xl space-y-5">
          <Badge variant="primary">{crams.badge}</Badge>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {crams.heading}
          </h1>
          <p className="text-lg leading-relaxed text-muted sm:text-xl">
            {crams.tagline}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button href={crams.links.primary.href}>
              {crams.links.primary.label}
            </Button>
            <Button href={crams.links.contact.href} variant="outline">
              {crams.links.contact.label}
            </Button>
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
            {crams.loop.heading}
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {crams.loop.steps.map((item) => (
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
    </>
  );
}
