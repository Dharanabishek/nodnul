import type { Metadata } from "next";
import { WaitlistForm } from "@/components/forms/WaitlistForm";
import { Badge, Card, Section } from "@/components/ui";
import { productsContent } from "@/content/site";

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
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-5 lg:col-span-7">
            <Badge variant="neutral">{reache.badge}</Badge>
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {reache.heading}
            </h1>
            <p className="text-lg leading-relaxed text-muted sm:text-xl">
              {reache.promise}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[10/9] overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/art/scene-reache.svg"
                alt="Reache outreach illustration"
                className="h-full w-full object-cover object-right"
              />
            </div>
          </div>
        </div>
      </Section>

      <Section surface="muted" spacing="md">
        <div className="space-y-6">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">
            {reache.whatToExpect.heading}
          </h2>
          {/* TODO: Confirm with founders which exact beta capabilities are live today */}
          <div className="grid gap-6 md:grid-cols-2">
            {reache.whatToExpect.items.map((item) => (
              <Card key={item.title} className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-base font-semibold text-foreground">
                    {item.title}
                  </h3>
                  {item.status ? (
                    <Badge variant="outline">{item.status}</Badge>
                  ) : null}
                </div>
                {item.description ? (
                  <p className="text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                ) : null}
              </Card>
            ))}
          </div>
        </div>
      </Section>

      <Section spacing="lg">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <Card className="space-y-5">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold tracking-tight text-foreground">
                {reache.waitlist.heading}
              </h2>
              <p className="text-sm leading-relaxed text-muted">
                {reache.waitlist.description}
              </p>
            </div>

            <WaitlistForm />
          </Card>

          <Card variant="muted" className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              {reache.responsibleUse.heading}
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              {reache.responsibleUse.body}
            </p>
          </Card>
        </div>
      </Section>
    </>
  );
}
