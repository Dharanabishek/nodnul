import type { Metadata } from "next";
import { Badge, Button, Card, Section } from "@/components/ui";
import { productsContent } from "@/content/products";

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
      <div className="max-w-2xl space-y-4">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {overview.heading}
        </h1>
        <p className="text-base leading-relaxed text-muted sm:text-lg">
          {overview.subheading}
        </p>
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
