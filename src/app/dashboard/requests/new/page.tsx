import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { NewServiceRequestForm } from "@/components/dashboard/NewServiceRequestForm";
import { Badge, Card, Section } from "@/components/ui";
import { dashboardContent } from "@/content/dashboard";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: dashboardContent.newRequest.metadata.title,
  description: dashboardContent.newRequest.metadata.description,
  openGraph: {
    title: dashboardContent.newRequest.metadata.title,
    description: dashboardContent.newRequest.metadata.description,
  },
};

async function NewRequestContent() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user || !user.email_confirmed_at) {
    redirect("/login");
  }

  const { newRequest } = dashboardContent;

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="space-y-4">
        <Link
          href={newRequest.backHref}
          className="inline-block text-sm font-medium text-muted transition-colors hover:text-foreground"
        >
          {newRequest.backLabel}
        </Link>
        <div>
          <Badge>{newRequest.badge}</Badge>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          {newRequest.heading}
        </h1>
        <p className="text-base leading-relaxed text-muted">
          {newRequest.description}
        </p>
      </div>

      <Card>
        <NewServiceRequestForm userId={user.id} />
      </Card>
    </div>
  );
}

export default function NewServiceRequestPage() {
  return (
    <Section spacing="lg">
      <Suspense
        fallback={
          <div className="mx-auto max-w-2xl space-y-4">
            <div className="h-6 w-32 animate-pulse rounded bg-surface" />
            <div className="h-10 w-64 animate-pulse rounded bg-surface" />
            <div className="h-64 w-full animate-pulse rounded-lg bg-surface" />
          </div>
        }
      >
        <NewRequestContent />
      </Suspense>
    </Section>
  );
}
