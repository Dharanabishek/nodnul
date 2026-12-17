import Link from "next/link";
import type { ReactNode } from "react";
import { BrandMark, Card, Section } from "@/components/ui";

export interface AuthPageShellProps {
  heading: string;
  subheading: string;
  children: ReactNode;
}

/**
 * Centered authentication layout modeled after CRAMS, featuring the NodNul
 * brand mark above the heading and a single-column card below.
 */
export function AuthPageShell({
  heading,
  subheading,
  children,
}: AuthPageShellProps) {
  return (
    <Section spacing="lg">
      <div className="mx-auto max-w-md space-y-6">
        <div className="space-y-2 text-center">
          <Link
            href="/"
            aria-label="Nodnul home"
            className="mx-auto mb-3 inline-flex items-center justify-center rounded-md px-2 py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <BrandMark priority size="md" />
          </Link>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            {heading}
          </h1>
          <p className="text-sm leading-relaxed text-muted">{subheading}</p>
        </div>
        <Card>{children}</Card>
      </div>
    </Section>
  );
}
