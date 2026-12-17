import type { Metadata } from "next";
import Image from "next/image";
import { Button, Card, Section } from "@/components/ui";
import { aboutContent } from "@/content/site";

export const metadata: Metadata = {
  title: aboutContent.metadata.title,
  description: aboutContent.metadata.description,
  openGraph: {
    title: aboutContent.metadata.title,
    description: aboutContent.metadata.description,
  },
};

export default function AboutPage() {
  const { heading, story, nameMeaning, location, cta, teamHeading, team } =
    aboutContent;

  return (
    <>
      <Section spacing="lg">
        <div className="max-w-3xl space-y-5">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {heading}
          </h1>
          <p className="text-lg leading-relaxed text-muted">{story}</p>
          <p className="text-base leading-relaxed text-muted">{nameMeaning}</p>
          <p className="text-sm font-medium text-subtle">{location}</p>
          <div className="pt-2">
            <Button href={cta.href} size="lg">
              {cta.label}
            </Button>
          </div>
        </div>
      </Section>

      <Section surface="muted" spacing="md">
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            {teamHeading}
          </h2>

          {/* TODO: Populate role, bio, and photo for each team member in src/content/site.ts when ready */}
          <div className="grid gap-6 md:grid-cols-2">
            {team.map((member) => (
              <Card key={member.name} className="flex items-start gap-4">
                {member.photo ? (
                  <Image
                    src={member.photo}
                    alt={member.name}
                    width={64}
                    height={64}
                    className="h-16 w-16 shrink-0 rounded-full border border-border object-cover"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-primary-border bg-primary-soft text-base font-semibold text-primary"
                  >
                    {member.initials}
                  </div>
                )}

                <div className="space-y-1.5">
                  <h3 className="text-lg font-semibold text-foreground">
                    {member.name}
                  </h3>
                  {member.role ? (
                    <p className="text-sm font-medium text-primary">
                      {member.role}
                    </p>
                  ) : null}
                  {member.bio ? (
                    <p className="text-sm leading-relaxed text-muted">
                      {member.bio}
                    </p>
                  ) : null}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
