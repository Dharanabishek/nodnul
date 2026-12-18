import type { Metadata } from "next";
import { Badge, Card, Section } from "@/components/ui";
import { legalContent } from "@/content/site";

const { privacy } = legalContent;

export const metadata: Metadata = {
  title: privacy.metadata.title,
  description: privacy.metadata.description,
  openGraph: {
    title: privacy.metadata.title,
    description: privacy.metadata.description,
  },
};

export default function PrivacyPage() {
  return (
    <Section spacing="lg">
      {/* TODO: Replace draft privacy copy in src/content/site.ts after legal review */}
      <div className="mx-auto max-w-3xl space-y-8">
        <div className="space-y-4 border-b border-border pb-6">
          {legalContent.draftBadge ? (
            <Badge variant="outline">{legalContent.draftBadge}</Badge>
          ) : null}
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {privacy.title}
          </h1>
          {legalContent.lastUpdatedLabel ? (
            <p className="text-sm text-subtle">{legalContent.lastUpdatedLabel}</p>
          ) : null}
          <p className="text-base leading-relaxed text-muted">{privacy.intro}</p>
        </div>

        <div className="space-y-6">
          {privacy.sections.map((section) => (
            <Card key={section.heading} variant="muted" className="space-y-2">
              <h2 className="text-lg font-semibold text-foreground">{section.heading}</h2>
              <p className="text-sm leading-relaxed text-muted">{section.body}</p>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
}
