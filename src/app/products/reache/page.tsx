import type { Metadata } from "next";
import { WaitlistForm } from "@/components/forms/WaitlistForm";
import { Badge, Card, Section } from "@/components/ui";
import { productsContent } from "@/content/products";

const { reache } = productsContent;

export const metadata: Metadata = {
  title: reache.metadata.title,
  description: reache.metadata.description,
  openGraph: {
    title: reache.metadata.title,
    description: reache.metadata.description,
  },
};

export default function ReachePage() {
  return (
    <>
      <Section spacing="lg">
        <div className="max-w-3xl space-y-5">
          <Badge variant="neutral">{reache.badge}</Badge>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {reache.heading}
          </h1>
          <p className="text-lg leading-relaxed text-muted sm:text-xl">
            {reache.promise}
          </p>
        </div>
      </Section>

      <Section surface="muted" spacing="md">
        <div className="space-y-6">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">
            {reache.whatToExpect.heading}
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {reache.whatToExpect.items.map((item) => (
              <Card key={item.title} className="space-y-2">
                <h3 className="text-base font-semibold text-foreground">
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

      <Section spacing="lg">
        <Card className="max-w-xl space-y-5">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              {reache.waitlist.heading}
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              {reache.waitlist.description}
            </p>
          </div>

          <WaitlistForm />

          <p className="text-xs leading-relaxed text-subtle">
            {reache.waitlist.complianceNote}
          </p>
        </Card>
      </Section>
    </>
  );
}
