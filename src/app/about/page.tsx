import type { Metadata } from "next";
import Image from "next/image";
import { Badge, Button, Card, Section } from "@/components/ui";
import { aboutContent } from "@/content/about";

export const metadata: Metadata = {
  title: aboutContent.metadata.title,
  description: aboutContent.metadata.description,
  openGraph: {
    title: aboutContent.metadata.title,
    description: aboutContent.metadata.description,
  },
};

export default function AboutPage() {
  const { hero, story, founders, cta } = aboutContent;

  return (
    <>
      <Section spacing="lg">
        <div className="max-w-3xl space-y-5">
          <Badge>{hero.badge}</Badge>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {hero.heading}
          </h1>
          <p className="text-lg leading-relaxed text-muted">{hero.description}</p>
        </div>
      </Section>

      <Section surface="muted" spacing="md">
        <div className="max-w-3xl space-y-5">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            {story.heading}
          </h2>
          <div className="space-y-4">
            {story.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-base leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </Section>

      <Section spacing="md">
        <div className="space-y-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              {founders.heading}
            </h2>
            <p className="text-sm leading-relaxed text-muted">{founders.description}</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {founders.profiles.map((founder) => (
              <Card key={founder.id} className="flex flex-col gap-5 sm:flex-row sm:items-start">
                <Image
                  src={founder.photoSrc}
                  alt={founder.photoAlt}
                  width={96}
                  height={96}
                  className="h-24 w-24 shrink-0 rounded-lg border border-border object-cover"
                />
                <div className="space-y-2">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{founder.name}</h3>
                    <p className="text-sm font-medium text-primary">{founder.role}</p>
                  </div>
                  <p className="text-sm leading-relaxed text-muted">{founder.bio}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      <Section surface="muted" spacing="md">
        <Card className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="max-w-xl space-y-2">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              {cta.heading}
            </h2>
            <p className="text-sm leading-relaxed text-muted">{cta.description}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Button href={cta.primaryHref} size="lg">
              {cta.primaryLabel}
            </Button>
            <Button href={cta.secondaryHref} variant="outline" size="lg">
              {cta.secondaryLabel}
            </Button>
          </div>
        </Card>
      </Section>
    </>
  );
}
