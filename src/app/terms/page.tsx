import type { Metadata } from "next";
import { Badge, Card, Section } from "@/components/ui";
import { legalContent } from "@/content/legal";

const { terms } = legalContent;

export const metadata: Metadata = {
  title: terms.metadata.title,
  description: terms.metadata.description,
  openGraph: {
    title: terms.metadata.title,
    description: terms.metadata.description,
  },
};

export default function TermsPage() {
  return (
    <Section spacing="lg">
      {/* TODO: Replace draft terms copy in src/content/legal.ts after legal review */}
      <div className="mx-auto max-w-3xl space-y-8">
        <div className="space-y-4 border-b border-border pb-6">
          <Badge variant="outline">{legalContent.draftBadge}</Badge>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {terms.title}
          </h1>
          <p className="text-sm text-subtle">{legalContent.lastUpdatedLabel}</p>
          <p className="text-base leading-relaxed text-muted">{terms.intro}</p>
        </div>

        <div className="space-y-6">
          {terms.sections.map((section) => (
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
