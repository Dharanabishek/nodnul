import type { Metadata } from "next";
import { Badge, Button, Card, Section } from "@/components/ui";
import { productsContent } from "@/content/site";

const { overview } = productsContent;

export const metadata: Metadata = {
  title: overview.metadata.title,
  description: overview.metadata.description,
  openGraph: {
    title: overview.metadata.title,
    description: overview.metadata.description,
  },
};

export default function ProductsPage() {
  return (
    <Section spacing="lg">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="space-y-4 lg:col-span-7">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {overview.heading}
          </h1>
          <p className="text-base leading-relaxed text-muted sm:text-lg">
            {overview.subheading}
          </p>
        </div>
        <Card variant="muted" className="space-y-3 lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-subtle">
            At a glance
          </p>
          <ul className="space-y-2 text-sm text-foreground">
            {overview.items.map((product) => (
              <li key={product.slug} className="flex items-center justify-between gap-3">
                <span className="font-medium">{product.name}</span>
                <Badge variant={product.badgeVariant}>{product.status}</Badge>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {overview.items.map((product) => (
          <Card key={product.slug} className="flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-xl font-semibold text-foreground">
                  {product.name}
                </h2>
                <Badge variant={product.badgeVariant}>{product.status}</Badge>
              </div>
              <p className="text-sm leading-relaxed text-muted">
                {product.summary}
              </p>
            </div>
            <div>
              <Button href={product.href} variant="outline">
                {product.ctaLabel}
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
